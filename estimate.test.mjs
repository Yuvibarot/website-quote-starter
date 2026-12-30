import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {estimate} from './estimate.mjs';

const sample = JSON.parse(readFileSync(new URL('example.json', import.meta.url), 'utf8'));
test('sixth page and SEO', () => {
  const {total,deposit,balance} = estimate(sample);
  assert.deepEqual([total, deposit, balance],[30000,15000,15000]);
});
test('lower page count keeps base allowance', () => {
  assert.equal(estimate({...sample, requestedPages: 3}).total, 27500);
});
test('deposit and balance add up', () => {
  const q = estimate({...sample, packageFee:24001, depositPercent:33});
  assert.equal(q.deposit,9900.33);
  assert.equal(q.balance,20100.67);
});
test('invalid prices and percentages are rejected', () => {
  assert.throws(() => estimate({...sample, packageFee:-10}));
  assert.throws(() => estimate({...sample, depositPercent:101}));
});
