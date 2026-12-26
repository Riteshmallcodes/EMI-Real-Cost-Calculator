# EMI Real Cost Calculator

**Live tool:** https://riteshmallcodes.github.io/EMI-Real-Cost-Calculator/

"EMI only ₹999" sounds cheap. This tool shows what you actually pay.

Enter the cash price, tenure, and either the EMI the shop quoted or the
interest rate. You get the total interest, the true interest rate, the
processing fee and lost cash discount added in, and one clear verdict:
how much extra the EMI costs you over paying cash.

## Features

- **Two modes** — "I know my EMI" (works backwards to the true interest
  rate) or "I know the interest rate" (calculates the EMI)
- **Real cost, not headline cost** — total interest + processing fee +
  the cash discount you give up in a "no-cost EMI" offer
- **Month-by-month chart** — how each EMI splits into interest and
  principal, and the balance left
- **Live calculation** — sliders and number boxes, results update instantly
- **Indian number format** — ₹1,00,000 style everywhere
- **100% private** — everything runs in your browser, nothing is uploaded
- **React + Vite** — small component-based codebase, EMI logic in pure,
  unit-tested functions

## How the maths works

Indian banks charge interest on the monthly reducing balance: each month,
interest is charged only on the principal still outstanding.

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
P = loan amount, r = annual rate / 12 / 100, n = number of months
```

When only the EMI is known, the rate is recovered by bisection — EMI rises
monotonically with the rate, so the answer is exact.

Two traps this tool exposes:

- **"No-cost EMI"** — the bank still charges interest; the seller's discount
  covers it. You still pay 18% GST on the interest, often a processing fee,
  and you may lose the discount offered for paying in full.
- **Flat rate** — a "10% flat rate" on a 3-year loan is roughly a 17.9%
  reducing-balance rate. Compare total interest, never the headline rate.

## Run locally

```bash
npm install
npm run dev
npm test
npm run build
```

## More money tips

Finance explained with fun, in Hindi, on Instagram:
[@money.mantra.hindi](https://www.instagram.com/money.mantra.hindi/)
