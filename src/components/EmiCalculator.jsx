import { useMemo, useState } from "react";
import Field from "./Field.jsx";
import Donut from "./Donut.jsx";
import useCountUp from "../hooks/useCountUp.js";
import { calculateEmi, formatINR } from "../utils/emi.js";
import { LIMITS, toNumber, validateAll, hasErrors } from "../utils/validate.js";

const DEFAULTS = { amount: "500000", rate: "9.5", tenure: "5", unit: "years" };

const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

export default function EmiCalculator() {
  const [form, setForm] = useState(DEFAULTS);
  const [touched, setTouched] = useState({});

  const errors = useMemo(() => validateAll(form), [form]);
  const valid = !hasErrors(errors);

  const result = useMemo(() => {
    if (!valid) return null;
    const tenure = toNumber(form.tenure);
    return calculateEmi({
      principal: toNumber(form.amount),
      annualRate: toNumber(form.rate),
      months: form.unit === "years" ? Math.round(tenure * 12) : tenure,
    });
  }, [form, valid]);

  const emi = useCountUp(result?.emi ?? 0);
  const interest = useCountUp(result?.totalInterest ?? 0);
  const total = useCountUp(result?.totalPayment ?? 0);

  const set = (field) => (value) => {
    setForm((f) => ({ ...f, [field]: value }));
    setTouched((t) => ({ ...t, [field]: true }));
  };
  const blur = (field) => () => setTouched((t) => ({ ...t, [field]: true }));
  const show = (field) => (touched[field] ? errors[field] : "");

  const switchUnit = (unit) => {
    if (unit === form.unit) return;
    const n = toNumber(form.tenure);
    let tenure = form.tenure;
    if (!Number.isNaN(n)) {
      tenure = unit === "months" ? String(Math.round(n * 12)) : String(+(n / 12).toFixed(2));
    }
    setForm((f) => ({ ...f, unit, tenure }));
  };

  const reset = () => {
    setForm(DEFAULTS);
    setTouched({});
  };

  const sliderValue = (field, min, max) => {
    const n = toNumber(form[field]);
    return Number.isNaN(n) ? min : clamp(n, min, max);
  };
  const tenureLimits = LIMITS[form.unit];

  return (
    <div className="calc">
      <section className="panel panel--inputs" aria-labelledby="inputs-title">
        <h2 id="inputs-title">Loan details</h2>

        <Field
          label="Loan amount"
          prefix="₹"
          value={form.amount}
          onChange={set("amount")}
          onBlur={blur("amount")}
          error={show("amount")}
          hint="Between ₹10,000 and ₹10 crore"
          slider={{ min: 100000, max: 10000000, step: 50000, value: sliderValue("amount", 100000, 10000000) }}
        />

        <Field
          label="Interest rate"
          suffix="% p.a."
          value={form.rate}
          onChange={set("rate")}
          onBlur={blur("rate")}
          error={show("rate")}
          hint="Between 0.1% and 36% per year"
          slider={{ min: 1, max: 30, step: 0.1, value: sliderValue("rate", 1, 30) }}
        />

        <Field
          label="Tenure"
          suffix={form.unit}
          value={form.tenure}
          onChange={set("tenure")}
          onBlur={blur("tenure")}
          error={show("tenure")}
          hint={form.unit === "years" ? "1 to 30 years" : "1 to 360 months"}
          slider={{
            min: tenureLimits.min,
            max: tenureLimits.max,
            step: 1,
            value: sliderValue("tenure", tenureLimits.min, tenureLimits.max),
          }}
        >
          <div className="toggle" role="group" aria-label="Tenure unit">
            {["years", "months"].map((u) => (
              <button
                key={u}
                type="button"
                className={form.unit === u ? "is-active" : ""}
                aria-pressed={form.unit === u}
                onClick={() => switchUnit(u)}
              >
                {u === "years" ? "Years" : "Months"}
              </button>
            ))}
          </div>
        </Field>

        <button type="button" className="btn-reset" onClick={reset}>
          Reset to defaults
        </button>
      </section>

      <section className="panel panel--result" aria-labelledby="result-title" aria-live="polite">
        <h2 id="result-title">Your repayment</h2>

        {result ? (
          <div className="result" key="ok">
            <p className="result__label">Monthly EMI</p>
            <p className="result__emi">{formatINR(emi)}</p>

            <div className="result__viz">
              <Donut principal={result.principal} interest={result.totalInterest} />
              <ul className="legend">
                <li>
                  <span className="dot dot--principal" />
                  <span>Principal</span>
                  <strong>{formatINR(result.principal)}</strong>
                </li>
                <li>
                  <span className="dot dot--interest" />
                  <span>Total interest</span>
                  <strong>{formatINR(interest)}</strong>
                </li>
              </ul>
            </div>

            <div className="result__total">
              <span>Total payment over {result.months} months</span>
              <strong>{formatINR(total)}</strong>
            </div>
          </div>
        ) : (
          <div className="empty" key="empty">
            <p className="empty__title">Fix the highlighted fields</p>
            <p>Your EMI appears here as soon as every field has a valid value.</p>
          </div>
        )}
      </section>
    </div>
  );
}
