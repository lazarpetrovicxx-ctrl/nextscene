// =================================================================
// FOOTER — dno sajta
// =================================================================
//
// Pojavljuje se na SVAKOJ stranici (jer je deo layout.tsx).
// Sitna komponenta — samo ime sajta i kratak tekst.

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <p className="site-footer-text">
          <strong>NextScene</strong> — Next gen movie catalog.
        </p>
        <p className="site-footer-meta">
          Built for learning purposes · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
