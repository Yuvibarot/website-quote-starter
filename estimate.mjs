import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

function whole(n, max = 9999999) {
  if (!Number.isSafeInteger(n) || n < 0 || n > max) throw new RangeError('Expected a whole number between 0 and ' + max);
  return n;
}

export function estimate(input) {
  const {currency, packageFee, includedPages, requestedPages, extraPageFee, items, depositPercent} = input;
  if (!['INR','EUR','USD','GBP'].includes(currency)) throw new Error('Use INR, EUR, USD or GBP');
  const extra = Math.max(0, whole(requestedPages, 500) - whole(includedPages, 500));
  const rows = [['Base package', whole(packageFee)], ['Additional pages × ' + extra, extra * whole(extraPageFee)]];
  for (const {name,fee} of items) {
    if (typeof name !== 'string' || !name.trim() || /[|\r\n<>]/.test(name)) throw new Error('Use a plain label for each line');
    rows.push([name, whole(fee)]);
  }
  const total = rows.reduce((sum, [,fee]) => sum + fee, 0);
  if (!Number.isSafeInteger(total * 100)) throw new RangeError('Estimate exceeds supported range');
  const deposit = total * whole(depositPercent, 100);
  return {rows,total,deposit:deposit / 100,balance:(total * 100 - deposit) / 100};
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const input = JSON.parse(readFileSync(process.argv[2] ?? new URL('example.json', import.meta.url), 'utf8'));
  const {rows,total,deposit,balance} = estimate(input);
  const money = new Intl.NumberFormat(input.currency === 'INR' ? 'en-IN' : 'en-US', {style:'currency',currency:input.currency});
  console.log('| Scope | Price |\n| --- | ---: |');
  for (const [label,fee] of [...rows,['**Total**',total],['Deposit',deposit],['Balance',balance]]) {
    console.log('| ' + label + ' | ' + money.format(fee) + ' |');
  }
}
