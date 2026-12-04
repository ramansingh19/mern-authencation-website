import { Link } from "react-router-dom";

function AuthLayout({ children, eyebrow = "SECURE ACCESS" }) {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <aside className="auth-showcase">
          <Link className="brand brand-on-dark" to="/">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path
                  d="M8 16.4 13.2 22 24 10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span>Northstar</span>
          </Link>

          <div className="showcase-copy">
            <span className="showcase-eyebrow">A calmer way to sign in</span>
            <h2>Your account, protected by design.</h2>
            <p>
              Simple, secure access to the things that matter. Pick up right
              where you left off.
            </p>
          </div>

          <div className="showcase-orbit" aria-hidden="true">
            <span className="orbit orbit-one" />
            <span className="orbit orbit-two" />
            <span className="orbit orbit-three" />
            <span className="orbit-core">
              <svg viewBox="0 0 48 48" fill="none">
                <path
                  d="M15 21v-4a9 9 0 0 1 18 0v4M12 21h24v19H12z"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <circle cx="24" cy="30" r="2" fill="currentColor" />
                <path d="M24 32v3" stroke="currentColor" strokeWidth="2.5" />
              </svg>
            </span>
          </div>

          <div className="showcase-footer">
            <span className="status-dot" />
            <span>Your privacy comes first</span>
            <span className="showcase-footer-line" />
            <span>01 / 03</span>
          </div>
        </aside>

        <div className="auth-form-panel">
          <div className="auth-mobile-brand">
            <Link className="brand" to="/">
              <span className="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="none">
                  <path
                    d="M8 16.4 13.2 22 24 10"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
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
