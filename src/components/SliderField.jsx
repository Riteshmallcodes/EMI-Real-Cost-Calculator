import { useEffect, useRef, useState } from 'react';
import { formatRupees } from '../lib/format.js';
import { positionToValue, valueToPosition } from '../lib/slider.js';

// One labelled input with a slider and a number box, kept in sync.
// Money fields use a log-scale slider (see lib/slider.js) so the same
// slider can set Rs 30,000 and Rs 50,00,000 accurately. The number box
// accepts typed values beyond the slider range and shows Indian comma
// formatting (10,00,000) when not being edited.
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
  floor,
}) {
  const [draft, setDraft] = useState(null); // text while typing, else null
  const inputRef = useRef(null);

  // If the value changes from outside (slider drag, another field),
  // drop any stale draft so the box always shows the real value.
  useEffect(() => {
    if (document.activeElement !== inputRef.current) setDraft(null);
  }, [value]);

  const shown = money ? formatRupees(value) : `${value}${suffix}`;
  const boxText = draft !== null
    ? draft
    : money
      ? new Intl.NumberFormat('en-IN').format(value)
      : String(value);

  const handleType = (e) => {
    const text = e.target.value.replace(/[^0-9.]/g, '');
    setDraft(text);
    if (text === '' || text === '.') return; // let them finish typing
    const parsed = Number(text);
    if (Number.isFinite(parsed)) onChange(parsed);
  };

  const sliderProps = money
    ? {
        min: 0,
        max: 1000,
        step: 1,
        value: valueToPosition(value, min, max, floor),
        onChange: (e) => onChange(positionToValue(Number(e.target.value), min, max, floor)),
      }
    : {
        min,
        max,
        step,
        value: Math.min(Math.max(value, min), max),
        onChange: (e) => onChange(Number(e.target.value)),
      };

  return (
    <div className="field">
      <div className="field-head">
        <label>{label}</label>
        <span className="field-value">{shown}</span>
      </div>
      <div className="field-controls">
        <input type="range" {...sliderProps} aria-label={label} />
        <input
          ref={inputRef}
          type="text"
          inputMode="decimal"
          value={boxText}
          onChange={handleType}
          onBlur={() => setDraft(null)}
          aria-label={`${label} value`}
        />
      </div>
      {hint ? <p className="field-hint">{hint}</p> : null}
    </div>
  );
}
