import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Profile() {
  const { user } = useAuth();
  const initial = user?.name?.trim()?.[0]?.toUpperCase() || "U";

  return (
    <main className="workspace-page page-container">
      <div className="workspace-heading profile-heading">
        <div>
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR ACCOUNT</span>
          <h1>Your profile</h1>
          <p>A simple overview of the details connected to your account.</p>
        </div>
        <Link className="button button-outline" to="/dashboard">
          ← Dashboard
        </Link>
      </div>

      <section className="profile-card">
        <div className="profile-cover">
          <div className="cover-orb cover-orb-one" />
          <div className="cover-orb cover-orb-two" />
          <span className="cover-label">NORTHSTAR / MEMBER</span>
        </div>
        <div className="profile-identity">
          <div className="avatar avatar-large">{initial}</div>
          <div>
            <h2>{user?.name || "Your name"}</h2>
            <p>{user?.email || "No email available"}</p>
          </div>
          <span className="profile-status"><i /> Active account</span>
        </div>

        <div className="profile-details">
          <div className="profile-detail">
            <span className="detail-label">FULL NAME</span>
            <strong>{user?.name || "Not provided"}</strong>
          </div>
          <div className="profile-detail">
            <span className="detail-label">EMAIL ADDRESS</span>
            <strong>{user?.email || "Not provided"}</strong>
          </div>
          <div className="profile-detail">
            <span className="detail-label">ACCOUNT ACCESS</span>
            <strong>Protected sign-in</strong>
          </div>
          <div className="profile-detail">
            <span className="detail-label">PROFILE SETTINGS</span>
            <strong>Managed securely</strong>
          </div>
        </div>
        <p className="profile-note">
          Need to change your details? Contact your workspace administrator.
        </p>
      </section>
    </main>
  );
}

export default Profile;
