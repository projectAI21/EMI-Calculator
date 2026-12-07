import test from "node:test";
import assert from "node:assert/strict";
import { calculateEmi } from "../src/utils/emi.js";
import { validateField, toNumber } from "../src/utils/validate.js";

test("EMI matches a known value (₹1,00,000 @ 12% for 12 months)", () => {
  const { emi } = calculateEmi({ principal: 100000, annualRate: 12, months: 12 });
  assert.ok(Math.abs(emi - 8884.88) < 0.01);
});

test("zero interest splits principal evenly", () => {
  const r = calculateEmi({ principal: 120000, annualRate: 0, months: 12 });
  assert.equal(r.emi, 10000);
  assert.equal(r.totalInterest, 0);
});

test("total interest = EMI * months - principal", () => {
  const r = calculateEmi({ principal: 500000, annualRate: 9.5, months: 60 });
  assert.ok(Math.abs(r.totalInterest - (r.emi * 60 - 500000)) < 1e-6);
});

test("validation rejects empty, text, negatives and out-of-range values", () => {
  assert.ok(validateField("amount", ""));
  assert.ok(validateField("amount", "abc"));
  assert.ok(validateField("amount", "-5000"));
  assert.ok(validateField("amount", "500"));
  assert.ok(validateField("rate", "99"));
  assert.ok(validateField("tenure", "0", "years"));
  assert.ok(validateField("tenure", "2.5", "months"));
  assert.equal(validateField("amount", "5,00,000"), "");
  assert.equal(validateField("rate", "9.5"), "");
  assert.equal(validateField("tenure", "2.5", "years"), "");
});

test("toNumber parses Indian-formatted input", () => {
  assert.equal(toNumber("5,00,000"), 500000);
  assert.ok(Number.isNaN(toNumber("1e5")));
});
