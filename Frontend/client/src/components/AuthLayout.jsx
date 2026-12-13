import { Link } from "react-router-dom";
import BrandMark from "./BrandMark";

function AuthLayout({ children, eyebrow = "Secure access" }) {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <aside className="auth-showcase">
          <Link className="brand brand-on-dark" to="/">
            <BrandMark />
            <span>Northstar</span>
          </Link>

          <div className="showcase-copy">
            <span className="showcase-eyebrow">A quieter way in</span>
            <h2>Find your bearing, then begin.</h2>
            <p>
              Sign in to a calm workspace that keeps your account close and
              the rest of the noise out.
            </p>
          </div>

          <div className="showcase-orbit" aria-hidden="true">
            <span className="orbit orbit-one" />
            <span className="orbit orbit-two" />
            <span className="orbit orbit-three" />
            <span className="orbit-core">✦</span>
          </div>

          <div className="showcase-footer">
            <span className="status-dot" />
            <span>Private by default</span>
            <span className="showcase-footer-line" />
            <span>North · Star</span>
          </div>
        </aside>

        <div className="auth-form-panel">
          <div className="auth-mobile-brand">
            <Link className="brand" to="/">
              <BrandMark />
              <span>Northstar</span>
            </Link>
          </div>
          <p className="form-eyebrow">{eyebrow}</p>
          {children}
        </div>
      </section>
      <p className="auth-legal">
        By continuing, you agree to keep your account information secure.
      </p>
    </main>
  );
}

export default AuthLayout;
