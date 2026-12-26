import { formatRupees, formatPercent } from '../lib/format.js';

export default function ResultPanel({ result, cashPrice }) {
  const {
    emi, annualRate, totalInterest, processingFee, lostDiscount,
    totalPaid, extraOverCash, extraPercent, loanAmount,
  } = result;

  const verdict =
    extraOverCash > 0
      ? `This ${formatRupees(cashPrice)} purchase costs you ${formatRupees(totalPaid)} on EMI — ${formatRupees(extraOverCash)} extra.`
      : `Good news: this EMI costs you no more than paying cash.`;

  return (
    <section className="panel result-panel" aria-live="polite">
      <h2>The real cost</h2>
      <p className="verdict">{verdict}</p>

      <div className="stat-grid">
        <div className="stat">
          <span className="stat-label">Monthly EMI</span>
          <span className="stat-value">{formatRupees(emi)}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Loan amount</span>
          <span className="stat-value">{formatRupees(loanAmount)}</span>
        </div>
        <div className="stat">
          <span className="stat-label">True interest rate</span>
          <span className="stat-value">{formatPercent(annualRate)} p.a.</span>
        </div>
        <div className="stat highlight">
          <span className="stat-label">Extra over cash</span>
          <span className="stat-value">
            {formatRupees(extraOverCash)}
            <small> ({formatPercent(extraPercent)})</small>
          </span>
        </div>
      </div>

      <table className="breakdown">
        <tbody>
          <tr>
            <td>Item price (cash)</td>
            <td>{formatRupees(cashPrice)}</td>
          </tr>
          <tr>
            <td>Total interest</td>
            <td className="cost">+ {formatRupees(totalInterest)}</td>
          </tr>
          {processingFee > 0 && (
            <tr>
              <td>Processing fee</td>
              <td className="cost">+ {formatRupees(processingFee)}</td>
            </tr>
          )}
          {lostDiscount > 0 && (
            <tr>
              <td>Cash discount you gave up</td>
              <td className="cost">+ {formatRupees(lostDiscount)}</td>
            </tr>
          )}
          <tr className="total-row">
            <td>Total you pay</td>
            <td>{formatRupees(totalPaid)}</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
