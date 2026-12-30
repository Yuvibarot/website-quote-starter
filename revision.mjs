import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {estimate} from './estimate.mjs';

function cents(value) {
  const n = Math.round(value * 100);
  if (typeof value !== "number" || !Number.isSafeInteger(n) || n < 0 || n / 100 !== value) {
    throw new RangeError("Enter a nonnegative amount with at most two decimal places");
  }
  return n;
}

export function compare(previous, proposed, paid) {
  if (previous.currency !== proposed.currency) throw new Error("Use the same currency for both versions");
  const before = cents(estimate(previous).total);
  const revision = estimate(proposed);
  const total = cents(revision.total);
  const received = cents(paid);
  const remaining = Math.max(0, total - received);
  const topUp = Math.max(0, cents(revision.deposit) - received);
  return {
    original: before / 100,
    change: (total - before) / 100,
    revised: total / 100,
    paid: received / 100,
    balance: remaining / 100,
    credit: Math.max(0, received - total) / 100,
    depositGap: topUp / 100,
    afterTopUp: (remaining - topUp) / 100
  };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const [previous, proposed, paid] = process.argv.slice(2);
  if (!previous || !proposed || !paid || !/^\d+(\.\d{1,2})?$/.test(paid)) {
    throw new Error("Usage: node revision.mjs original.json revised.json 13750");
  }
  const read = path => JSON.parse(readFileSync(path, "utf8"));
  const old = read(previous);
  const values = compare(old,read(proposed),Number(paid));
  const format = new Intl.NumberFormat(old.currency==='INR'?'en-IN':'en-US',{style:'currency',currency:old.currency});
  console.log('| Quote revision | Amount |\n| --- | ---: |');
  for (const [label,key] of [
    ['Original quote','original'],['Scope change','change'],['Revised quote','revised'],
    ['Already paid','paid'],['Unpaid balance','balance'],['Overpayment','credit']
  ]) console.log('| ' + label + ' | ' + format.format(values[key]) + ' |');
  if(values.depositGap>0) {
    console.log('\nIf both sides agree to keep the revised deposit percentage, ' +
      format.format(values.depositGap) + ' would bring the deposit up to that percentage. ' +
      'That amount is part of the unpaid balance. The balance after that payment would be ' +
      format.format(values.afterTopUp) + '.');
  }
}
