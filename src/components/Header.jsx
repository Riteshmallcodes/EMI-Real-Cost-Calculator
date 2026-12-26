export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div>
          <h1>EMI Real Cost Calculator</h1>
          <p className="tagline">
            &ldquo;EMI only &#8377;999&rdquo; sounds cheap. See what you actually pay.
          </p>
        </div>
        <a
          className="insta-badge"
          href="https://www.instagram.com/money.mantra.hindi/"
          target="_blank"
          rel="noreferrer"
        >
          <span className="insta-icon" aria-hidden="true" />
          @money.mantra.hindi
        </a>
      </div>
    </header>
  );
}
