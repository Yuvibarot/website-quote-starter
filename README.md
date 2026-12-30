# Website quote starter for freelancers

[![PageKaju website estimate example](website-quote.png)](https://pagekaju.futurestingray8192.chatgpt.site/?ref=github)

A small set of reusable templates and a zero-dependency JavaScript calculator for pricing a website and handling changes after the brief is agreed.

[Build an estimate in your browser](https://pagekaju.futurestingray8192.chatgpt.site/?ref=github) · [Copy the quote template](website-estimate.md) · [Use a change request](scope-change.md) · [Try a branded calculator](https://pagekaju.futurestingray8192.chatgpt.site/studio?ref=github)

## What does one more page cost?

Assume the brief covers five pages for ₹24,000, plus ₹3,500 for SEO setup. A sixth page adds ₹2,500. With a 50% deposit the revised estimate looks like this.

| Item | Amount |
| --- | ---: |
| Business website, up to five pages | ₹24,000 |
| One extra page | ₹2,500 |
| SEO setup | ₹3,500 |
| **Total** | **₹30,000** |
| Due at kickoff | ₹15,000 |
| Balance | ₹15,000 |

The numbers are illustrative. Enter your own rates, delivery assumptions and exclusions. If the client already paid a deposit, subtract actual payments before asking for a further payment.

## Run it locally

With Node.js 20 or newer, use the included example or supply the path to your own JSON file.

```sh
node estimate.mjs example.json
node --test *.test.mjs
```

The script calculates one fixed package plus pages over the allowance and optional line items. All input amounts are whole currency units. Deposits are rounded to the nearest hundredth and the balance is the difference. Currency codes control formatting only. The script reads a local file, prints a Markdown estimate to standard output and makes no network calls.

## What if the client already paid?

Say the original five-page quote was ₹27,500 and the client paid half. When the sixth page brings the total to ₹30,000, subtract the ₹13,750 actually received. The unpaid balance is **₹16,250**. If both parties agree to keep a 50% deposit, ₹1,250 of that balance could be paid now and ₹15,000 later.

Compare the two JSON files and enter the amount actually received as the last argument.

```sh
node revision.mjs original.json example.json 13750
```

The command prints a Markdown comparison you can paste into a scope change. It shows any overpayment separately. Both quotes must use the same currency. Work locally and leave client names and payment references out of the files.

## Handle a scope change

Before saying yes, compare the request with the deliverables. A broken agreed feature needs a fix. A new feature calls for a price and timeline discussion. Offer a swap only if you have checked that it fits the original effort.

> We can add the booking form for ₹8,000 and two extra working days. We could also launch on the existing date and add bookings later. Which would you prefer?

Use the [change request](scope-change.md) to document the choice. Avoid posting client data in issues.

## Browser version

[PageKaju](https://pagekaju.futurestingray8192.chatgpt.site/?ref=github) lets you edit prices, save drafts locally and prepare a WhatsApp message or PDF without installing anything. The optional [Studio Kit demo](https://pagekaju.futurestingray8192.chatgpt.site/studio?ref=github) lets you try a studio name and brand colour on web design, photography and video quotes. The separate paid kit exports a calculator for your website. Purchase enquiries are open.

Feel free to copy and adapt these two templates and the example calculator for your own projects. The paid Studio Kit is separate from this repository.
