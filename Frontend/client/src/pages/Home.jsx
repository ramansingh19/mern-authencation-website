import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Home() {
  const { isAuthenticated, user } = useAuth();

  return (
    <main>
      <section className="home-hero page-container">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> Your space, in sync</span>
          <h1>
            A clearer way to
            <span className="hero-accent">move forward.</span>
          </h1>
          <p>
            One quiet place for your account, your profile, and whatever you
            want to do next — without the clutter.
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

        <div className="hero-visual" aria-label="A Northstar night sky">
          <div className="visual-sky">
            <span className="sky-star sky-star-one">✦</span>
            <span className="sky-star sky-star-two">✧</span>
            <span className="sky-star sky-star-three">✦</span>
            <span className="sky-star sky-star-four">★</span>
            <div className="sky-copy">
              <span className="sky-kicker">Tonight’s bearing</span>
              <strong>{user?.name || "True north"}</strong>
              <span>{user?.email || "A little more room to think."}</span>
            </div>
          </div>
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
          <p>Your profile and account details stay close, never buried.</p>
        </div>
        <div className="feature-card">
          <span className="feature-number">03</span>
          <div className="feature-icon feature-icon-green">✓</div>
          <h2>Sign in securely</h2>
          <p>Private access, with a recovery path when you need one.</p>
        </div>
      </section>

      <footer className="site-footer page-container">
        <span>© {new Date().getFullYear()} Northstar</span>
        <span>Thoughtful tools for everyday work.</span>
      </footer>
    </main>
  );
}

export default Home;
