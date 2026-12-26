import { formatRupees, formatRupeesExact } from '../lib/format.js';

// Interest vs principal split over the loan.
// Short loans show every month; long loans (car/home, up to 360 months)
// are grouped by year so the page does not become hundreds of rows tall.
// Bars are plain CSS — no chart library needed for this.
export default function ScheduleChart({ schedule }) {
  const byYear = schedule.length > 60;
  const rows = byYear
    ? groupByYear(schedule)
    : schedule.map((r) => ({ ...r, label: String(r.month) }));
  const maxPayment = Math.max(...rows.map((r) => r.payment), 1);

  return (
    <section className="panel">
      <h2>{byYear ? 'Year by year' : 'Month by month'}</h2>
      <p className="panel-note">
        Early EMIs are mostly interest. Later EMIs mostly repay the loan.
      </p>
      <div className="legend">
        <span><i className="swatch interest" /> Interest</span>
        <span><i className="swatch principal" /> Principal</span>
      </div>
      <div className="chart">
        {rows.map((row) => (
          <div className="chart-row" key={row.label}>
            <span className="chart-month">{row.label}</span>
            <div
              className="chart-bar"
              title={`${byYear ? 'Year' : 'Month'} ${row.label}: interest ${formatRupeesExact(row.interest)}, principal ${formatRupeesExact(row.principal)}`}
            >
              <span
                className="bar-interest"
                style={{ width: `${(row.interest / maxPayment) * 100}%` }}
              />
              <span
                className="bar-principal"
                style={{ width: `${(row.principal / maxPayment) * 100}%` }}
              />
            </div>
            <span className="chart-balance">{formatRupees(row.balance)}</span>
          </div>
        ))}
      </div>
      <p className="chart-caption">
        Right column: loan balance left after that {byYear ? 'year' : 'month'}.
      </p>
    </section>
  );
}

function groupByYear(schedule) {
  const years = [];
  for (let i = 0; i < schedule.length; i += 12) {
    const chunk = schedule.slice(i, i + 12);
    years.push({
      label: `Y${years.length + 1}`,
      interest: chunk.reduce((s, r) => s + r.interest, 0),
      principal: chunk.reduce((s, r) => s + r.principal, 0),
      payment: chunk.reduce((s, r) => s + r.payment, 0),
      balance: chunk[chunk.length - 1].balance,
    });
  }
  return years;
}
