import { formatRupeesExact } from '../lib/format.js';

// Month-by-month split of interest vs principal.
// Bars are plain CSS — no chart library needed for this.
export default function ScheduleChart({ schedule }) {
  const maxPayment = Math.max(...schedule.map((r) => r.payment), 1);
  return (
    <section className="panel">
      <h2>Month by month</h2>
      <p className="panel-note">
        Early EMIs are mostly interest. Later EMIs mostly repay the loan.
      </p>
      <div className="legend">
        <span><i className="swatch interest" /> Interest</span>
        <span><i className="swatch principal" /> Principal</span>
      </div>
      <div className="chart">
        {schedule.map((row) => (
          <div className="chart-row" key={row.month}>
            <span className="chart-month">{row.month}</span>
            <div className="chart-bar" title={`Month ${row.month}: interest ${formatRupeesExact(row.interest)}, principal ${formatRupeesExact(row.principal)}`}>
              <span
                className="bar-interest"
                style={{ width: `${(row.interest / maxPayment) * 100}%` }}
              />
              <span
                className="bar-principal"
                style={{ width: `${(row.principal / maxPayment) * 100}%` }}
              />
            </div>
            <span className="chart-balance">{formatRupeesExact(row.balance)}</span>
          </div>
        ))}
      </div>
      <p className="chart-caption">Right column: loan balance left after that month.</p>
    </section>
  );
}
