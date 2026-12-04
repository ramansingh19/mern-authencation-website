import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Dashboard() {
  const { user } = useAuth();
  const firstName = user?.name?.trim()?.split(/\s+/)[0] || "there";

  return (
    <main className="workspace-page page-container">
      <div className="workspace-heading">
        <div>
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR WORKSPACE</span>
          <h1>Good to have you here, {firstName}.</h1>
          <p>Your account is ready. Here’s your Northstar at a glance.</p>
        </div>
        <Link className="button button-primary" to="/profile">
          View profile <span aria-hidden="true">→</span>
        </Link>
      </div>

      <section className="dashboard-welcome">
        <div className="welcome-copy">
          <span className="welcome-label">A FRESH START</span>
          <h2>Make space for what matters.</h2>
          <p>
            Your personal space is set up and ready. You can review your account
            details or come back whenever you need a moment of clarity.
          </p>
          <Link className="welcome-link" to="/profile">
            Review your account <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="welcome-art-circle" />
          <div className="welcome-art-line line-one" />
          <div className="welcome-art-line line-two" />
          <div className="welcome-art-star">✦</div>
          <div className="welcome-art-pill">NORTHSTAR&nbsp; / &nbsp;01</div>
        </div>
      </section>

      <section className="dashboard-grid" aria-label="Account overview">
        <article className="overview-card">
          <span className="overview-icon icon-mint">✓</span>
          <span className="overview-label">ACCOUNT STATUS</span>
          <strong>Looking good</strong>
          <p>You’re signed in and ready to go.</p>
        </article>
        <article className="overview-card">
          <span className="overview-icon icon-blue">@</span>
          <span className="overview-label">SIGNED IN AS</span>
          <strong className="overview-email">{user?.email}</strong>
          <p>Your email is linked to this account.</p>
        </article>
        <article className="overview-card overview-card-link">
          <span className="overview-icon icon-lilac">↗</span>
          <span className="overview-label">YOUR DETAILS</span>
          <strong>Profile & account</strong>
          <p>Check the information associated with your account.</p>
          <Link className="card-link" to="/profile">Open profile <span aria-hidden="true">→</span></Link>
        </article>
      </section>
    </main>
  );
}

export default Dashboard;
