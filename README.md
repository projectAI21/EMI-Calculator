# Loan EMI Calculator

A small, accessible loan EMI calculator built with **React 18** and **Vite**. Enter a loan amount, interest rate and tenure to see the monthly EMI, total interest and total payment, with live validation and a principal-vs-interest chart.

## Features

- **Inputs:** loan amount (₹), annual interest rate (%), tenure in years or months, each with a synced slider
- **Outputs:** monthly EMI, total interest, total payment, and an interest-share donut chart
- **Validation:** clear inline messages for empty, non-numeric, negative, out-of-range and fractional-month values; the result is hidden until every field is valid
- **Accessible:** labelled inputs, `aria-invalid`, `role="alert"` errors, keyboard-friendly controls, visible focus states
- **Motion:** animated count-up numbers, a ring that redraws on change, and error feedback. All disabled automatically for users who prefer reduced motion
- **Responsive:** works from phones to desktops
- **Tested:** unit tests for the EMI formula and validation rules

## How the EMI is calculated

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

- `P` = loan amount
- `r` = monthly interest rate = annual rate ÷ 12 ÷ 100
- `n` = tenure in months

Total payment = EMI × n, and total interest = total payment − P. A 0% rate is handled separately (EMI = P ÷ n).

## Validation rules

| Field | Allowed |
| --- | --- |
| Loan amount | ₹10,000 to ₹10,00,00,000 |
| Interest rate | 0.1% to 36% per year |
| Tenure | 1–30 years (whole months, e.g. 2.5) or 1–360 months (whole numbers) |

Indian-style commas (`5,00,000`) are accepted in any field.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm test         # run unit tests
npm run build    # production build in /dist
```

Requires Node.js 18 or newer.

## Project structure

```
src/
├── components/
│   ├── EmiCalculator.jsx   # state, validation wiring, results
│   ├── Field.jsx           # input + slider + accessible error
│   └── Donut.jsx           # principal vs interest ring
├── hooks/useCountUp.js     # number animation (reduced-motion aware)
├── utils/
│   ├── emi.js              # EMI formula and INR formatting
│   └── validate.js         # limits, parsing and error messages
├── App.jsx
├── main.jsx
└── styles.css
tests/emi.test.js
```

## Design decisions

- **Pure logic is separate from UI** (`utils/`), so the formula and validation are easy to test without rendering anything.
- **Inputs are text fields**, not `type="number"`, so I can show specific error messages instead of the browser silently discarding bad input.
- **Errors appear after a field is touched**, so users aren't shown red messages before they've typed anything.
- **Results are estimates.** Real lenders may round EMI or add fees, which this does not model.

## Deploy to GitHub Pages (optional)

```bash
npm run build
# publish the dist/ folder, e.g. with the gh-pages package or a GitHub Action
```

The Vite `base` is set to `./`, so the build works from any sub-path.
