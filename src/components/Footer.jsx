export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-insta">
          More money tips in Hindi on Instagram:{' '}
          <a href="https://www.instagram.com/money.mantra.hindi/" target="_blank" rel="noreferrer">
            @money.mantra.hindi
          </a>
        </p>
        <p className="footer-note">
          This calculator uses the monthly reducing-balance method used by banks in India.
          Your lender&rsquo;s final schedule may differ slightly because of fees, taxes and
          the exact EMI date. Always check the Key Fact Statement before you sign.
        </p>
      </div>
    </footer>
  );
}
