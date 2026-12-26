// EMI maths for Indian retail loans.
//
// Every loan here uses the monthly reducing-balance method, which is how
// banks and NBFCs in India charge interest: each month, interest is charged
// only on the principal still outstanding.
//
// Standard formula (P = loan amount, r = monthly rate, n = months):
//   EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
//   r   = annual rate (%) / 12 / 100

/** Monthly EMI for a reducing-balance loan. Rate is annual percent. */
export function emiFromRate(principal, annualRatePercent, months) {
  if (months <= 0) return 0;
  if (annualRatePercent <= 0) return principal / months;
  const r = annualRatePercent / 1200;
  const growth = Math.pow(1 + r, months);
  return (principal * r * growth) / (growth - 1);
}

/**
 * Find the annual interest rate (%) that produces a given EMI.
 * There is no closed-form inverse, so we bisect: EMI grows monotonically
 * with the rate, which makes bisection exact and safe.
 * Returns 0 when the EMI only repays the principal.
 */
export function rateFromEmi(principal, emi, months) {
  if (principal <= 0 || months <= 0) return 0;
  if (emi * months <= principal) return 0;
  let low = 0;
  let high = 200; // 200% p.a. is far above any retail loan
  for (let i = 0; i < 80; i++) {
    const mid = (low + high) / 2;
    if (emiFromRate(principal, mid, months) < emi) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

/**
 * Month-by-month repayment schedule.
 * Each row: interest charged on the opening balance, principal repaid,
 * and the closing balance. The final row is adjusted so the balance
 * ends at exactly zero despite rounding.
 */
export function buildSchedule(principal, annualRatePercent, months, emi) {
  const r = annualRatePercent / 1200;
  const rows = [];
  let balance = principal;
  for (let month = 1; month <= months; month++) {
    const interest = balance * r;
    let principalPaid = emi - interest;
    if (month === months || principalPaid > balance) {
      principalPaid = balance;
    }
    balance = Math.max(0, balance - principalPaid);
    rows.push({
      month,
      interest,
      principal: principalPaid,
      payment: interest + principalPaid,
      balance,
    });
  }
  return rows;
}

/**
 * Full real-cost calculation.
 *
 * Inputs:
 *   cashPrice       price if you pay in full today
 *   downPayment     paid upfront (not financed)
 *   months          number of EMIs
 *   mode            'emi'  -> user knows the EMI amount
 *                   'rate' -> user knows the annual interest rate (%)
 *   emi             monthly EMI (mode 'emi')
 *   annualRate      annual interest rate % (mode 'rate')
 *   processingFee   one-time fee charged by the lender
 *   lostDiscount    cash/full-payment discount you give up by taking EMI
 *                   (the hidden cost inside most "no-cost EMI" offers)
 */
export function calculateRealCost(input) {
  const {
    cashPrice,
    downPayment = 0,
    months,
    mode,
    emi: givenEmi = 0,
    annualRate: givenRate = 0,
    processingFee = 0,
    lostDiscount = 0,
  } = input;

  const loanAmount = Math.max(0, cashPrice - downPayment);

  let emi;
  let annualRate;
  if (mode === 'rate') {
    annualRate = givenRate;
    emi = emiFromRate(loanAmount, annualRate, months);
  } else {
    emi = givenEmi;
    annualRate = rateFromEmi(loanAmount, emi, months);
  }

  const schedule = buildSchedule(loanAmount, annualRate, months, emi);
  const totalEmiPaid = schedule.reduce((sum, row) => sum + row.payment, 0);
  const totalInterest = schedule.reduce((sum, row) => sum + row.interest, 0);

  // What leaves your pocket in total, versus paying cash today.
  // The lost discount is counted because paying in full would have
  // cost (cashPrice - lostDiscount).
  const totalPaid = downPayment + totalEmiPaid + processingFee;
  const cashCost = cashPrice - lostDiscount;
  const extraOverCash = totalPaid - cashCost;

  return {
    loanAmount,
    emi,
    annualRate,
    schedule,
    totalInterest,
    processingFee,
    lostDiscount,
    totalPaid,
    cashCost,
    extraOverCash,
    extraPercent: cashCost > 0 ? (extraOverCash / cashCost) * 100 : 0,
  };
}

/** Validate raw form values. Returns an error message or null. */
export function validateInput(input) {
  const { cashPrice, downPayment, months, mode, emi, annualRate, processingFee, lostDiscount } = input;
  if (!Number.isFinite(cashPrice) || cashPrice <= 0) return 'Enter the cash price of the item.';
  if (!Number.isFinite(downPayment) || downPayment < 0) return 'Down payment cannot be negative.';
  if (downPayment >= cashPrice) return 'Down payment is equal to the price — no loan is needed.';
  if (!Number.isInteger(months) || months < 1 || months > 360) return 'Tenure must be between 1 and 360 months.';
  if (mode === 'emi') {
    if (!Number.isFinite(emi) || emi <= 0) return 'Enter your monthly EMI amount.';
    if (emi * months < cashPrice - downPayment) {
      return 'These EMIs do not even repay the loan amount. Check the EMI or tenure.';
    }
  } else {
    if (!Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) {
      return 'Interest rate must be between 0% and 100% per year.';
    }
  }
  if (!Number.isFinite(processingFee) || processingFee < 0) return 'Processing fee cannot be negative.';
  if (!Number.isFinite(lostDiscount) || lostDiscount < 0) return 'Lost discount cannot be negative.';
  if (lostDiscount >= cashPrice) return 'Lost discount cannot be more than the price.';
  return null;
}
