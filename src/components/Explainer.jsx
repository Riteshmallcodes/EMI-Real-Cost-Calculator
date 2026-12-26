export default function Explainer() {
  return (
    <section className="panel explainer">
      <h2>Three things shops don&rsquo;t tell you</h2>
      <div className="explainer-grid">
        <article>
          <h3>1. &ldquo;No-cost EMI&rdquo; is not free</h3>
          <p>
            The bank still charges interest. The seller gives a discount equal to that
            interest, so your EMIs add up to the sticker price. You still pay 18% GST on
            the interest and often a processing fee — and you may lose the discount
            offered for paying in full. Add that lost discount above to see the truth.
          </p>
        </article>
        <article>
          <h3>2. Flat rate is a trap</h3>
          <p>
            A &ldquo;10% flat rate&rdquo; charges interest on the full original amount for
            the whole tenure. On a 3-year loan that is roughly equal to a 17.9%
            reducing-balance rate. Banks quote reducing balance; some dealers quote flat.
            Always compare the total interest, not the headline rate.
          </p>
        </article>
        <article>
          <h3>3. Longer tenure, more interest</h3>
          <p>
            Stretching the tenure makes the EMI look small but the total interest grows.
            Try it above: double the months and watch &ldquo;Extra over cash&rdquo; climb.
            The cheapest EMI is the shortest one you can comfortably afford.
          </p>
        </article>
      </div>
    </section>
  );
}
