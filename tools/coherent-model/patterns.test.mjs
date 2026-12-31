import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validatePatterns } from './patterns.mjs';

const page = rows => `## Capabilities\n\n### Billing\n\n| Entity | Level | What it is | Canonical concept |\n|---|---|---|---|\n${rows}\n`;
function run(rows, bindings = []) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'patterns-'));
  try {
    fs.mkdirSync(path.join(root, 'industry-patterns'));
    fs.writeFileSync(path.join(root, 'industry-patterns/x.md'), page(rows));
    const source = 'industry-patterns/x.md';
    return validatePatterns(root, { patterns: [{ source }], bindings: bindings.map(b => ({ source, ...b })) });
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
}

test('a page whose entities have a level and a matching binding is valid', () => {
  assert.deepEqual(run('| Invoice | Simple | A bill. | x |', [{ term: 'Invoice (Standard)', section: 'Billing' }]), []);
});
test('an entity without a level, or listed twice, is refused', () => {
  const errors = run('| Invoice | Not set | A bill. | x |\n| Invoice | Simple | A bill. | x |');
  assert.match(errors.join('\n'), /without a level/);
  assert.match(errors.join('\n'), /listed twice/);
});
test('a binding that names no entity, or another capability, is refused', () => {
  const errors = run('| Invoice | Simple | A bill. | x |', [{ term: 'Payment', section: 'Billing' }, { term: 'Invoice', section: 'Sales' }]);
  assert.match(errors[0], /names no entity/);
  assert.match(errors[1], /not the entity's capability/);
});
