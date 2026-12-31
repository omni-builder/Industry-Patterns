import fs from 'node:fs';
import path from 'node:path';

const LEVELS = ['Simple', 'Standard', 'Enterprise'];
const cells = line => line.split(/(?<!\\)\|/).slice(1, -1).map(c => c.trim());

// The entity rows of a pattern page: [{ entity, level, capability }], from each capability's entity table.
export function entityRows(text) {
  const rows = [];
  let capability, inTable = false;
  for (const line of text.split(/\r?\n/)) {
    const heading = line.match(/^(#{2,3}) (.+?)\s*$/);
    if (heading) { capability = heading[1] === '###' ? heading[2] : undefined; inTable = false; continue; }
    if (!line.startsWith('|')) { inTable = false; continue; }
    const row = cells(line);
    if (row[0] === 'Entity' && row[1] === 'Level') { inTable = true; continue; }
    if (inTable && capability && !/^:?-+:?$/.test(row[0])) rows.push({ entity: row[0], level: row[1], capability });
  }
  return rows;
}

export function validatePatterns(root, model) {
  const errors = [];
  for (const { source } of model.patterns) {
    if (!source.startsWith('industry-patterns/') || source.endsWith('/cross-industry.md')) continue;
    const file = path.join(root, source);
    if (!fs.existsSync(file)) continue; // reported as a missing pattern page
    const rows = entityRows(fs.readFileSync(file, 'utf8'));
    if (!rows.length) errors.push(`Pattern has no entity tables: ${source}`);
    const home = new Map();
    for (const { entity, level, capability } of rows) {
      if (!LEVELS.includes(level)) errors.push(`Entity without a level in ${source}: ${entity} (${level})`);
      if (home.has(entity.toLowerCase())) errors.push(`Entity listed twice in ${source}: ${entity}`);
      home.set(entity.toLowerCase(), capability);
    }
    for (const b of model.bindings.filter(b => b.source === source)) {
      const term = b.term.replace(/ \((Simple|Standard|Enterprise)\)$/, '').toLowerCase();
      if (!home.has(term)) errors.push(`Binding names no entity of ${source}: ${b.term}`);
      else if (home.get(term) !== b.section) errors.push(`Binding section is not the entity's capability in ${source}: ${b.term}`);
    }
  }
  return errors;
}
