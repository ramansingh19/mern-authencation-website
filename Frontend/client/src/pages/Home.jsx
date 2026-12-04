import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Home() {
  const { isAuthenticated, user } = useAuth();

  return (
    <main>
      <section className="home-hero page-container">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR SPACE, IN SYNC</span>
          <h1>
            A clearer way to
            <span className="hero-accent"> move forward.</span>
          </h1>
          <p>
            One thoughtful place for your account, your profile, and the next
            thing you want to make happen.
          </p>
          <div className="hero-actions">
            <Link
              className="button button-primary button-large"
              to={isAuthenticated ? "/dashboard" : "/register"}
            >
              {isAuthenticated ? "Go to dashboard" : "Create your account"}
              <span aria-hidden="true">→</span>
            </Link>
            {!isAuthenticated && (
              <Link className="button button-quiet button-large" to="/login">
                I already have an account
              </Link>
            )}
          </div>
          {isAuthenticated && (
            <p className="hero-greeting">Welcome back, {user?.name?.split(" ")[0]}.</p>
          )}
          <div className="hero-proof">
            <span className="proof-icon">✓</span>
            <span>Private by default</span>
            <span className="proof-separator" />
            <span>Made for focus</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="A preview of your Northstar account">
          <div className="visual-glow" />
          <div className="visual-orbit visual-orbit-one" />
          <div className="visual-orbit visual-orbit-two" />
          <div className="visual-spark spark-one">✦</div>
          <div className="visual-spark spark-two">✧</div>
          <div className="visual-card">
            <div className="visual-card-top">
              <span className="visual-brand-mark">N</span>
              <span className="visual-menu"><i /><i /><i /></span>
            </div>
            <div className="visual-avatar">N</div>
            <span className="visual-kicker">YOUR WORKSPACE</span>
            <strong>{user?.name || "A little more clarity"}</strong>
            <span className="visual-email">
              {user?.email || "Everything in its right place"}
            </span>
            <div className="visual-divider" />
            <div className="visual-card-footer">
              <span><i className="visual-live-dot" /> Account protected</span>
              <span className="visual-arrow">↗</span>
            </div>
          </div>
          <div className="floating-note">
            <span className="floating-note-check">✓</span>
            <span><strong>All set</strong><small>Your space is ready</small></span>
          </div>
          <div className="visual-caption">A little more room to think.</div>
        </div>
      </section>

      <section className="home-features page-container" aria-label="Product benefits">
        <div className="feature-card">
          <span className="feature-number">01</span>
          <div className="feature-icon feature-icon-blue">↗</div>
          <h2>Find your focus</h2>
          <p>A clean dashboard keeps your account and next steps easy to find.</p>
        </div>
        <div className="feature-card">
          <span className="feature-number">02</span>
          <div className="feature-icon feature-icon-lilac">⌘</div>
          <h2>Stay in control</h2>
          <p>Your profile and account details are always within reach.</p>
        </div>
        <div className="feature-card">
          <span className="feature-number">03</span>
          <div className="feature-icon feature-icon-green">✓</div>
          <h2>Sign in securely</h2>
          <p>Private account access, with helpful recovery when you need it.</p>
        </div>
      </section>

      <footer className="site-footer page-container">
        <span>© {new Date().getFullYear()} Northstar</span>
        <span>Thoughtful tools for your everyday.</span>
      </footer>
    </main>
  );
}

export default Home;
