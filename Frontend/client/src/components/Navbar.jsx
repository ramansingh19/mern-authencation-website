import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import BrandMark from "./BrandMark";

function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated, user, signOut } = useAuth();

  const handleSignOut = () => {
    signOut();
    navigate("/", { replace: true });
  };

  const linkClass = ({ isActive }) =>
    `nav-link${isActive ? " nav-link-active" : ""}`;

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Northstar home">
          <BrandMark />
          <span>Northstar</span>
        </Link>

        <div className="nav-links">
          <NavLink className={linkClass} to="/" end>Home</NavLink>
          {isAuthenticated && (
            <>
              <NavLink className={linkClass} to="/dashboard">Dashboard</NavLink>
              <NavLink className={linkClass} to="/profile">Profile</NavLink>
            </>
          )}
        </div>

        <div className="nav-actions">
          {isAuthenticated ? (
            <>
              <span className="nav-user">
                <span className="avatar avatar-small">
                  {user?.name?.trim()?.[0]?.toUpperCase() || "U"}
                </span>
                <span className="nav-user-name">{user?.name || "Your account"}</span>
              </span>
              <button className="button button-outline button-compact" onClick={handleSignOut} type="button">
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link className="nav-login" to="/login">Sign in</Link>
              <Link className="button button-primary button-compact" to="/register">
                Get started
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
