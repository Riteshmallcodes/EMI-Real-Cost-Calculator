import { formatRupees } from '../lib/format.js';

// One labelled input with a slider and a number box, kept in sync.
// This is the pattern every Indian finance calculator uses, because
// dragging is fast and typing is exact.
export default function SliderField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  money = false,
  suffix = '',
  hint,
}) {
  const shown = money ? formatRupees(value) : `${value}${suffix}`;
  return (
    <div className="field">
      <div className="field-head">
        <label>{label}</label>
        <span className="field-value">{shown}</span>
      </div>
      <div className="field-controls">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={Math.min(Math.max(value, min), max)}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={label}
        />
        <input
          type="number"
          min={min}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={`${label} value`}
        />
      </div>
      {hint ? <p className="field-hint">{hint}</p> : null}
    </div>
  );
}
