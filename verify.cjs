// Synthetic software check for a trusted copy of this research tool.
// Run with Node.js from a downloaded or cloned release. No package installation is needed.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const kernel = html.match(/<script id="kernel">([\s\S]*?)<\/script>/)[1];
const demo = JSON.parse(html.match(/const sample=(\[[^\]]+\]);/)[1]);
assert.equal(demo.length, 27);
assert.equal(demo[7], 98);
const ctx = vm.createContext({});
vm.runInContext(kernel, ctx, {timeout: 5000});
const pct = x => (100 * x).toFixed(1);
const result = ctx.score(demo, true);
assert.equal(pct(result.p), '14.4');
assert.equal(result.grouped.length, 27);
assert.ok(Math.abs(result.expected + result.grouped.reduce((a, b) => a+b, 0) - result.margin) < 0.00005);
assert.deepEqual(Array.from(ctx.perturb(demo), pct), ['24.7','14.4','6.5']);
const missing = demo.slice();
missing[7] = null;
assert.equal(ctx.perturb(missing), null);
assert.ok(Number.isFinite(ctx.score(missing, false)));
console.log('PASS | synthetic example | SpO2 97%, 98%, 99% -> 24.7%, 14.4%, 6.5%');

// Study panel is descriptive and does not change the example.
const study = vm.runInContext(html.match(/const observed=(\[[\s\S]*?\]);/)[1],ctx);
assert.match(html,/Lobar pneumonia on first chest CT/);
assert.match(html,/大叶性肺炎/);
assert.ok(html.includes("connect-src 'none'"));
assert.equal(study.length,2);
for (const [i,d] of study.entries()) {
  assert.deepEqual([d.cut,d.n,d.cases,d.cross,d.lowInScope,d.exited],
    [[5,172,6,129,87,59],[10,301,18,163,171,83]][i]);
  assert.equal(pct(d.cases/d.n),['3.5','6.0'][i]);
  assert.equal(pct((145-d.cases)/145),['95.9','87.6'][i]);
  assert.equal(pct(ctx.score(demo,false)), '14.4');
}
console.log('PASS | external validation summaries | 5% and 10%');
