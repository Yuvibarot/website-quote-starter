import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compare} from './revision.mjs';
const revised = JSON.parse(readFileSync(new URL('example.json',import.meta.url),'utf8'));
const before = {...revised,requestedPages:5};
test('a sixth page with the original deposit already received',()=>{
  assert.deepEqual(compare(before,revised,13750),{
    original:27500,change:2500,revised:30000,paid:13750,balance:16250,credit:0,depositGap:1250,afterTopUp:15000
  });
});
test('a smaller scope can leave an overpayment',()=>{
  const v = compare(revised,before,30000);
  assert.deepEqual([v.change,v.balance,v.credit,v.depositGap],[-2500,0,2500,0]);
});
test('a partial payment can include cents',()=>{
  const v=compare(before,revised,15123.45);
  assert.deepEqual([v.depositGap,v.balance,v.afterTopUp],[0,14876.55,14876.55]);
});
test('mismatched currencies and invalid amounts fail',()=>{
  assert.throws(()=>compare(before,{...revised,currency:'EUR'},0));
  for(const paid of [-1,1.005,'100',Infinity,Number.NaN,undefined]) assert.throws(()=>compare(before,revised,paid));
});
