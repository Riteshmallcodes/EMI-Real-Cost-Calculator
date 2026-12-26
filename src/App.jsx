import { useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SliderField from './components/SliderField.jsx';
import ResultPanel from './components/ResultPanel.jsx';
import ScheduleChart from './components/ScheduleChart.jsx';
import Explainer from './components/Explainer.jsx';
import { calculateRealCost, validateInput } from './lib/emi.js';

export default function App() {
  const [cashPrice, setCashPrice] = useState(30000);
  const [downPayment, setDownPayment] = useState(0);
  const [months, setMonths] = useState(12);
  const [mode, setMode] = useState('emi'); // 'emi' | 'rate'
  const [emi, setEmi] = useState(2750);
  const [annualRate, setAnnualRate] = useState(14);
  const [processingFee, setProcessingFee] = useState(199);
  const [lostDiscount, setLostDiscount] = useState(0);

  // Keep dependent fields valid when the price shrinks below them.
  const handleCashPrice = (price) => {
    setCashPrice(price);
    setDownPayment((d) => Math.min(d, Math.max(price - 1000, 0)));
    setLostDiscount((d) => Math.min(d, Math.max(price - 1, 0)));
  };

  const input = {
    cashPrice, downPayment, months, mode, emi, annualRate,
    processingFee, lostDiscount,
  };
  const error = validateInput(input);
  const result = useMemo(
    () => (error ? null : calculateRealCost(input)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cashPrice, downPayment, months, mode, emi, annualRate, processingFee, lostDiscount, error],
  );

  return (
    <>
      <Header />
      <main className="container">
        <div className="layout">
          <section className="panel inputs">
            <h2>Your purchase</h2>

            <SliderField
              label="Cash price of the item"
              value={cashPrice}
              onChange={handleCashPrice}
              min={5000}
              max={5000000}
              money
            />
            <SliderField
              label="Down payment (paid today)"
              value={downPayment}
              onChange={setDownPayment}
              min={0}
              max={Math.max(cashPrice - 1000, 0)}
              money
            />
            <SliderField
              label="Tenure"
              value={months}
              onChange={setMonths}
              min={3}
              max={360}
              suffix=" months"
            />

            <div className="mode-toggle" role="tablist" aria-label="What do you know?">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'emi'}
                className={mode === 'emi' ? 'active' : ''}
                onClick={() => setMode('emi')}
              >
                I know my EMI
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'rate'}
                className={mode === 'rate' ? 'active' : ''}
                onClick={() => setMode('rate')}
              >
                I know the interest rate
              </button>
            </div>

            {mode === 'emi' ? (
              <SliderField
                label="Monthly EMI the shop quoted"
                value={emi}
                onChange={setEmi}
                min={100}
                max={500000}
                floor={100}
                money
                hint="We work backwards from this to find the true interest rate."
              />
            ) : (
              <SliderField
                label="Interest rate (per year)"
                value={annualRate}
                onChange={setAnnualRate}
                min={0}
                max={36}
                step={0.1}
                suffix="%"
                hint="Reducing-balance rate, as banks quote it."
              />
            )}

            <SliderField
              label="Processing fee (one time)"
              value={processingFee}
              onChange={setProcessingFee}
              min={0}
              max={100000}
              floor={100}
              money
            />
            <SliderField
              label="Cash discount you give up"
              value={lostDiscount}
              onChange={setLostDiscount}
              min={0}
              max={1000000}
              money
              hint="For “no-cost EMI”: the discount or cashback you would get for paying in full."
            />

            {error ? <p className="error" role="alert">{error}</p> : null}
          </section>

          {result ? <ResultPanel result={result} cashPrice={cashPrice} /> : null}
        </div>

        {result ? <ScheduleChart schedule={result.schedule} /> : null}
        <Explainer />
      </main>
      <Footer />
    </>
  );
}
