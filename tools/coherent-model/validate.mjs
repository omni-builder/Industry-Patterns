import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateLinks } from './links.mjs';
import { validateRequirements } from './requirements.mjs';
import { validatePatterns } from './patterns.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const model = JSON.parse(fs.readFileSync(path.join(root, 'model/model.json'), 'utf8'));
const aliases = JSON.parse(fs.readFileSync(path.join(root, 'model/terminology-aliases.json'), 'utf8'));
const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
const exists = p => typeof p === 'string' && !path.isAbsolute(p)
  && path.resolve(root, p).startsWith(root + path.sep) && fs.existsSync(path.join(root, p));
const index = (items, key, label) => {
  const result = new Map();
  for (const item of items) {
    check(!result.has(item[key]), `Duplicate ${label}: ${item[key]}`);
    result.set(item[key], item);
  }
  return result;
};
const concepts = index(model.concepts, 'path', 'concept');
const subjects = index(model.subjects, 'name', 'subject');
for (const subject of subjects.values()) check(exists(subject.path), `Missing subject page: ${subject.path}`);
// Entity placement: a concept sits in its subject, in a folder named after its main entity.
// The folder is a container only: no page of its own, no entry in the manifest.
for (const concept of concepts.values()) {
  check(exists(concept.path), `Missing concept page: ${concept.path}`);
  const subject = subjects.get(concept.subject);
  check(subject, `Unknown concept subject: ${concept.path}`);
  const folder = path.posix.dirname(concept.path);
  check(subject && path.posix.dirname(folder) === path.posix.dirname(subject.path), `Concept outside its subject: ${concept.path}`);
  const mainEntity = `${folder}/${path.posix.basename(folder)}.md`;
  check(concepts.get(mainEntity)?.subject === concept.subject, `Folder lacks its main entity: ${folder}`);
  const seen = new Set([concept.path]);
  let parent = concept.specializes;
  while (parent) {
    if (!concepts.has(parent)) { errors.push(`Unknown ancestor: ${parent}`); break; }
    if (seen.has(parent)) { errors.push(`Specialization cycle: ${concept.path}`); break; }
    seen.add(parent); parent = concepts.get(parent).specializes;
  }
}
const bindingKeys = new Set();
for (const b of model.bindings) {
  const key = JSON.stringify([b.source, b.section, b.term]);
  check(!bindingKeys.has(key), `Duplicate source binding: ${key}`); bindingKeys.add(key);
  check(exists(b.source) && concepts.has(b.concept), `Invalid source binding: ${key}`);
}
const patterns = index(model.patterns, 'source', 'pattern');
for (const b of model.bindings) check(patterns.has(b.source), `Binding lacks pattern: ${b.source}`);
for (const p of model.patterns) {
  check(exists(p.source), `Missing pattern page: ${p.source}`);
  const expected = new Set(model.bindings.filter(b => b.source === p.source).map(b => concepts.get(b.concept)?.subject));
  check(Array.isArray(p.subjects) && expected.size === p.subjects.length && p.subjects.every(s => expected.has(s)), `Wrong pattern subject selection: ${p.source}`);
}
for (const a of aliases.aliases) check(model.bindings.some(b => b.source === a.source && b.term === a.term && b.concept === a.canonical), `Alias lacks binding: ${a.term}`);
for (const r of model.relationships) {
  check(exists(r.source) && r.role && r.cardinality, `Incomplete relationship: ${JSON.stringify(r)}`);
  for (const key of ['sourceConcept', 'targetConcept']) check(r[key] === null || concepts.has(r[key]), `Unknown relationship endpoint: ${r[key]}`);
  check(r.status === (r.sourceConcept && r.targetConcept ? 'resolved' : 'review'), `Wrong resolution status: ${r.sourceTerm}`);
}


// Canonical manifest paths must reference the actual coherent tree, not legacy migration roots.
for (const entry of [...model.subjects, ...model.concepts]) {
  check(entry.path.startsWith('model/subjects/'), `Noncanonical model path: ${entry.path}`);
}
for (const relationship of model.relationships) {
  // An unresolved compound endpoint is a semantic-review item, never an inferred match.
  check(relationship.status === 'review' || (relationship.sourceConcept && relationship.targetConcept),
    `Invalid resolved relationship: ${relationship.sourceTerm} → ${relationship.targetTerm}`);
}

const entityFolders = new Set([...concepts.keys()].map(p => path.posix.dirname(p)));
for (const folder of entityFolders) for (const file of fs.readdirSync(path.join(root, folder))) {
  const page = `${folder}/${file}`;
  if (file.endsWith('.md') && !concepts.has(page)) errors.push(`Entity folder holds a page that is no concept: ${page}`);
}
// The MDE Workbench's navigation and custom views: every path they name exists, every subject is in the navigator,
// and every page type has its description in workbench/types/.
const navigationFile = path.join(root, 'navigation.yaml');
if (fs.existsSync(navigationFile)) {
  const named = [...fs.readFileSync(navigationFile, 'utf8').matchAll(/\b(?:folder|file): ([^,}\s]+)/g)].map(m => m[1]);
  for (const p of named) check(exists(p), `Navigation names a missing path: ${p}`);
  for (const s of subjects.values()) check(named.includes(path.posix.dirname(s.path)), `Subject missing from the navigation: ${s.name}`);
}
const workbenchFile = path.join(root, 'workbench.json');
if (fs.existsSync(workbenchFile)) {
  const workbench = JSON.parse(fs.readFileSync(workbenchFile, 'utf8'));
  for (const [folder, page] of Object.entries(workbench.views ?? {})) check(exists(folder) && exists(page), `Invalid view: ${folder} → ${page}`);
  if (workbench.landing) check(exists(workbench.landing), `Missing landing view: ${workbench.landing}`);
}
const typesFolder = path.join(root, 'workbench/types');
if (fs.existsSync(typesFolder)) {
  const described = new Set(fs.readdirSync(typesFolder).map(f => f.replace(/\.md$/, '')));
  const used = new Set();
  const walk = dir => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === 'node_modules' || e.name === 'output') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.md')) { const t = fs.readFileSync(p, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1].match(/^type: *(.+?)\s*$/m)?.[1]; if (t && t !== 'concept-type') used.add(t); }
  } };
  walk(root);
  for (const t of used) check(described.has(t), `Page type without a description in workbench/types: ${t}`);
}

// An industry pattern is one page by capability: every entity row has a level, each entity appears once, and each
// binding's section is the capability whose entity table names its term. Cross-industry has no capabilities.
errors.push(...validatePatterns(root, model));

for (const legacy of ['patterns', 'knowledge-bases', 'model/domains', 'domains', 'industry-patterns/behavior']) check(!fs.existsSync(path.join(root, legacy)), `Retired folder remains: ${legacy}`);
const requirements = validateRequirements(root, model);
errors.push(...requirements.errors);

// Cover discovery docs, subject requirements and tool docs as well as entity pages.
const links = validateLinks(root);
errors.push(...links.errors);
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`Valid: ${subjects.size} Subjects, ${concepts.size} concepts in ${entityFolders.size} entity folders, ${requirements.requirements.length} requirements, ${model.bindings.length} source bindings, ${model.relationships.length} relationships (${model.relationships.filter(r => r.status === 'review').length} for semantic review). Local links checked in ${links.pages} Markdown pages.`);
