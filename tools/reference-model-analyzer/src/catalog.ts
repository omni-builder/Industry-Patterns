import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { MdeCatalog, MdeConcept, ReferenceAttribute } from './types.ts';
import { object, name, list } from './validation.ts';
export async function loadCatalog(file: string): Promise<MdeCatalog> {
    const data = JSON.parse(await readFile(file, 'utf8'));
    if (Array.isArray(data)) {
        const concepts = data.map((item, i) => { const c = object(item, `concepts[${i}]`); for (const k of ['domain', 'mainEntity', 'entity'])
            name(c[k], `concept.${k}`); return c as MdeConcept; });
        return { concepts, domains: [...new Set(concepts.map(c => c.domain))], mainEntities: [...new Map(concepts.map(c => [`${c.domain}\0${c.mainEntity}`, { name: c.mainEntity, domain: c.domain }])).values()], capabilities: [], interfaces: [], warnings: ['Legacy concept list: relationship, capability, and interface comparison is limited to supplied detail.'] };
    }
    const manifest = object(data, 'canonical manifest');
    const root = path.resolve(path.dirname(file), '..');
    const paths = new Set(list(manifest.concepts, 'manifest.concepts').map(c => c.path));
    // An entity's folder is a container named after its main entity (`<subject>/<main-entity>/<main-entity>.md`).
    // It is the analyzer's comparison context; the catalog has no concept for it.
    const byPath = new Map<string, any>(manifest.concepts.map((c: any) => [c.path, c]));
    const folders = new Map<string, { name: string; domain: string; path: string }>();
    for (const c of manifest.concepts) {
        const folder = path.posix.dirname(c.path);
        const main = byPath.get(`${folder}/${path.posix.basename(folder)}.md`);
        if (!main)
            throw new Error(`Folder lacks its main entity: ${folder}`);
        if (!folders.has(folder))
            folders.set(folder, { name: main.name, domain: main.subject ?? main.domain, path: main.path });
    }
    let aliases: Array<{
        term: string;
        source: string;
        canonical: string;
    }> = [];
    try {
        aliases = JSON.parse(await readFile(path.join(path.dirname(file), 'terminology-aliases.json'), 'utf8')).aliases;
    }
    catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT')
            throw error;
    }
    function local(p: string) { if (path.isAbsolute(p))
        throw new Error(`Canonical paths must be relative: ${p}`); const resolved = path.resolve(root, p); if (!resolved.startsWith(root + path.sep))
        throw new Error(`Canonical path escapes repository: ${p}`); return resolved; }
    const requirements = manifest.requirements
        ? list(object(JSON.parse(await readFile(local(manifest.requirements), 'utf8')), 'requirements registry').requirements, 'requirements')
        : [];
    const capabilities = manifest.capabilities ?? requirements.filter(r => r.type === 'capability');
    const concepts: MdeConcept[] = [];
    for (const raw of manifest.concepts) {
        const c = object(raw, 'manifest concept');
        name(c.name, 'concept.name');
        const a = folders.get(path.posix.dirname(c.path))!;
        if (c.specializes && !paths.has(c.specializes))
            throw new Error(`Unknown specialization ancestor: ${c.specializes}`);
        const text = await readFile(local(c.path), 'utf8');
        const attributes: ReferenceAttribute[] = [];
        // Markdown provides logical attribute names, not inferred types or implementation constraints.
        for (const match of text.matchAll(/^Logical attributes(?: may include)?: (.+)$/gm))
            for (const attr of match[1].replace(/\.$/, '').split(';').map(s => s.trim()))
                if (attr && !attributes.some(a => a.name === attr))
                    attributes.push({ name: attr });
        concepts.push({ domain: c.subject ?? c.domain, mainEntity: a.name, entity: c.name, path: c.path, specializes: c.specializes, attributes, scopedAliases: aliases.filter(x => x.canonical === c.path).map(x => ({ term: x.term, source: x.source })), relationships: [] });
    }
    const bypath = new Map(concepts.map(c => [c.path, c]));
    for (const r of manifest.relationships ?? [])
        if (r.status === 'resolved') {
            const c = bypath.get(r.sourceConcept);
            if (!c || !bypath.has(r.targetConcept))
                throw new Error('Canonical relationship has unknown endpoint');
            c.relationships!.push({ name: r.role, target: r.targetConcept, cardinality: r.cardinality });
        }
    return { concepts, domains: list(manifest.subjects ?? manifest.domains, 'manifest.subjects').map(d => d.name), mainEntities: [...folders.values()], capabilities, interfaces: manifest.interfaces ?? [], warnings: [...(capabilities.length ? ['The capability inventory covers only registered requirements; other industry capabilities may remain unmodeled.'] : ['The canonical manifest has no capability inventory; supplied capabilities remain review candidates.']), ...(manifest.interfaces?.length ? [] : ['The canonical manifest has no interface inventory; supplied interfaces remain review candidates.'])] };
}
