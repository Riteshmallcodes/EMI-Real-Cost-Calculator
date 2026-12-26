// Smart (log-scale) slider mapping for money fields.
//
// A plain linear slider from Rs 5,000 to Rs 50,00,000 is useless at the
// small end: one pixel would jump thousands of rupees, so a Rs 30,000
// fridge could never be set accurately. A log scale gives equal slider
// travel to each "times ten" band, and values are rounded to a sensible
// step for their size (Rs 100 steps for small amounts, Rs 25,000 steps
// for lakhs). Typing in the number box always stays exact.

const POSITIONS = 1000; // internal slider resolution

/** Round a money value to a step that suits its size. */
export function roundMoney(value) {
  if (value <= 0) return 0;
  const step =
    value < 10000 ? 100 :
    value < 100000 ? 500 :
    value < 1000000 ? 5000 : 25000;
  return Math.round(value / step) * step;
}

/**
 * Convert a slider position (0..1000) to a value between min and max.
 * When min is 0, position 0 is exactly 0 and the rest of the travel is
 * log-scaled from `floor` (the smallest non-zero value) to max.
 */
export function positionToValue(position, min, max, floor = 1000) {
  const t = Math.min(Math.max(position, 0), POSITIONS) / POSITIONS;
  if (t <= 0) return min;
  if (t >= 1) return max;
  const low = min > 0 ? min : floor;
  const value = Math.exp(Math.log(low) + t * (Math.log(max) - Math.log(low)));
  return Math.min(Math.max(roundMoney(value), min), max);
}

/** Convert a value back to a slider position (0..1000). */
export function valueToPosition(value, min, max, floor = 1000) {
  if (value <= min) return 0;
  if (value >= max) return POSITIONS;
  const low = min > 0 ? min : floor;
  if (value <= low) return 0;
  const t = (Math.log(value) - Math.log(low)) / (Math.log(max) - Math.log(low));
  return Math.round(Math.min(Math.max(t, 0), 1) * POSITIONS);
}
