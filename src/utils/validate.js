export const LIMITS = {
  amount: { min: 10000, max: 100000000 }, // ₹10,000 – ₹10 crore
  rate: { min: 0.1, max: 36 }, // % per year
  years: { min: 1, max: 30 },
  months: { min: 1, max: 360 },
};

/** Turns user text ("5,00,000", "₹ 5L"-style junk excluded) into a number, or NaN. */
export function toNumber(raw) {
  const cleaned = String(raw ?? "").replace(/[,\s₹]/g, "");
  if (cleaned === "" || !/^\d*\.?\d+$|^\d+\.$/.test(cleaned)) return NaN;
  return Number(cleaned);
}

const fmt = (n) => n.toLocaleString("en-IN");

/** Returns an error message string, or "" when the value is valid. */
export function validateField(field, raw, unit = "years") {
  const text = String(raw ?? "").trim();
  const labels = { amount: "loan amount", rate: "interest rate", tenure: "tenure" };

  if (text === "") return `Enter the ${labels[field]}.`;

  const value = toNumber(text);
  if (Number.isNaN(value)) {
    return `The ${labels[field]} must be a positive number, without letters or symbols.`;
  }

  if (field === "amount") {
    const { min, max } = LIMITS.amount;
    if (value < min) return `Loan amount must be at least ₹${fmt(min)}.`;
    if (value > max) return `Loan amount can't be more than ₹${fmt(max)}.`;
  }

  if (field === "rate") {
    const { min, max } = LIMITS.rate;
    if (value < min) return `Interest rate must be at least ${min}% per year.`;
    if (value > max) return `Interest rate can't be more than ${max}% per year.`;
  }

  if (field === "tenure") {
    const { min, max } = LIMITS[unit];
    if (unit === "months" && !Number.isInteger(value)) {
      return "Tenure in months must be a whole number.";
    }
    const months = unit === "years" ? Math.round(value * 12) : value;
    if (value < min) return `Tenure must be at least ${min} ${unit === "years" ? "year" : "month"}.`;
    if (value > max) return `Tenure can't be more than ${max} ${unit}.`;
    if (unit === "years" && Math.abs(value * 12 - months) > 1e-9) {
      return "Tenure in years must be a whole number of months (for example 2.5).";
    }
  }

  return "";
}

export function validateAll({ amount, rate, tenure, unit }) {
  return {
    amount: validateField("amount", amount),
    rate: validateField("rate", rate),
    tenure: validateField("tenure", tenure, unit),
  };
}

export const hasErrors = (errors) => Object.values(errors).some(Boolean);
