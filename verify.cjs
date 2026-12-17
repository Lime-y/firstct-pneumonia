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
