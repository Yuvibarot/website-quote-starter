# Website quote starter for freelancers

[![PageKaju website estimate example](website-quote.png)](https://pagekaju.futurestingray8192.chatgpt.site/?ref=github)

A small set of reusable templates and a zero-dependency JavaScript calculator for pricing a website and handling changes after the brief is agreed.

[Build an estimate in your browser](https://pagekaju.futurestingray8192.chatgpt.site/?ref=github) · [Copy the quote template](website-estimate.md) · [Use a change request](scope-change.md)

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
node --test estimate.test.mjs
```

The script calculates one fixed package plus pages over the allowance and optional line items. All input amounts are whole currency units. Deposits are rounded to the nearest hundredth and the balance is the difference. Currency codes control formatting only. The script reads a local file, prints a Markdown estimate to standard output and makes no network calls.

## Handle a scope change

Before saying yes, compare the request with the deliverables. A broken agreed feature needs a fix. A new feature calls for a price and timeline discussion. Offer a swap only if you have checked that it fits the original effort.

> We can add the booking form for ₹8,000 and two extra working days. We could also launch on the existing date and add bookings later. Which would you prefer?

Use the [change request](scope-change.md) to document the choice. Avoid posting client data in issues.

## Browser version

[PageKaju](https://pagekaju.futurestingray8192.chatgpt.site/?ref=github) lets you edit prices, save drafts locally and prepare a WhatsApp message or PDF without installing anything. The optional [Studio Kit demo](https://pagekaju.futurestingray8192.chatgpt.site/?ref=github#studio) shows the separate paid editor’s output for studios that want a branded calculator on their own website. Purchase enquiries are open.

Feel free to copy and adapt these two templates and the example calculator for your own projects. The paid Studio Kit is separate from this repository.
