import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  emiFromRate, rateFromEmi, buildSchedule, calculateRealCost, validateInput,
} from '../src/lib/emi.js';

const near = (actual, expected, tolerance, label) => {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `${label}: expected ~${expected}, got ${actual}`,
  );
};

// Worked examples cross-checked against published EMI tables:
// Rs 10,00,000 at 12% for 12 months -> EMI Rs 88,849, interest Rs 66,186.
test('standard EMI formula matches published example', () => {
  near(emiFromRate(1000000, 12, 12), 88849, 2, 'EMI 10L 12% 12m');
});

// Rs 5,00,000 at 10% for 36 months -> EMI Rs 16,134, interest Rs 80,809.
test('bike/car-size loan matches published example', () => {
  const emi = emiFromRate(500000, 10, 36);
  near(emi, 16134, 2, 'EMI 5L 10% 36m');
  near(emi * 36 - 500000, 80809, 60, 'total interest');
});

test('rate can be recovered from EMI (shop quotes only EMI)', () => {
  // Fridge Rs 30,000, shop says EMI Rs 2,750 x 12. True rate ~18.0% p.a.
  const rate = rateFromEmi(30000, 2750, 12);
  near(rate, 18.0, 0.3, 'recovered rate');
  near(emiFromRate(30000, rate, 12), 2750, 1, 'round trip EMI');
});

test('zero interest edge case', () => {
  assert.equal(emiFromRate(12000, 0, 12), 1000);
  assert.equal(rateFromEmi(12000, 1000, 12), 0);
  const r = calculateRealCost({
    cashPrice: 12000, downPayment: 0, months: 12, mode: 'rate', annualRate: 0,
  });
  near(r.totalInterest, 0, 0.01, 'zero interest');
  near(r.extraOverCash, 0, 0.01, 'no extra');
});

test('no-cost EMI: lost discount and fee are real cost', () => {
  // Phone Rs 60,000, 6 x Rs 10,000 "no-cost" EMI, Rs 199 fee,
  // Rs 3,000 cash discount given up. Extra = 199 + 3000 = Rs 3,199.
  const r = calculateRealCost({
    cashPrice: 60000, downPayment: 0, months: 6, mode: 'emi', emi: 10000,
    processingFee: 199, lostDiscount: 3000,
  });
  near(r.annualRate, 0, 0.01, 'headline rate');
  near(r.extraOverCash, 3199, 1, 'real extra cost');
  near(r.totalPaid, 60199, 1, 'total paid');
});

test('down payment reduces the loan', () => {
  const r = calculateRealCost({
    cashPrice: 100000, downPayment: 20000, months: 24, mode: 'rate', annualRate: 12,
  });
  assert.equal(r.loanAmount, 80000);
  near(r.emi, emiFromRate(80000, 12, 24), 0.01, 'EMI on loan part');
  near(r.totalPaid, 20000 + r.emi * 24, 1, 'total paid');
});

test('schedule ends at zero and splits interest/principal', () => {
  const emi = emiFromRate(30000, 14, 12);
  const rows = buildSchedule(30000, 14, 12, emi);
  assert.equal(rows.length, 12);
  near(rows[11].balance, 0, 0.01, 'final balance');
  assert.ok(rows[0].interest > rows[11].interest, 'interest shrinks over time');
  near(
    rows.reduce((s, r) => s + r.principal, 0),
    30000, 0.5, 'principal repaid in full',
  );
});

test('validation catches bad input', () => {
  assert.ok(validateInput({ cashPrice: 0, downPayment: 0, months: 12, mode: 'emi', emi: 1000 }));
  assert.ok(validateInput({ cashPrice: 30000, downPayment: 30000, months: 12, mode: 'emi', emi: 1000 }));
  assert.ok(validateInput({ cashPrice: 30000, downPayment: 0, months: 12, mode: 'emi', emi: 100 }));
  assert.ok(validateInput({ cashPrice: 30000, downPayment: 0, months: 0, mode: 'rate', annualRate: 10 }));
  assert.equal(
    validateInput({ cashPrice: 30000, downPayment: 0, months: 12, mode: 'emi', emi: 2750, processingFee: 199, lostDiscount: 0 }),
    null,
  );
});
