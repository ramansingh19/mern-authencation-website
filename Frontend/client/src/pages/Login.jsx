import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";
import { useAuth } from "../context/useAuth";
import api, { getApiError } from "../lib/api";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const { data } = await api.post("/auth/login", { email, password });
      signIn(data);
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(getApiError(requestError, "We couldn’t sign you in. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout eyebrow="WELCOME BACK">
      <div className="form-heading">
        <h1>Sign in to your account</h1>
        <p>Enter your details below to continue.</p>
      </div>

      {location.state?.notice && (
        <div className="form-alert form-alert-success" role="status">
          {location.state.notice}
        </div>
      )}
      {error && (
        <div className="form-alert form-alert-error" role="alert">
          {error}
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="field-label" htmlFor="login-email">
          Email address
        </label>
        <input
          className="text-input"
          id="login-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <div className="field-row">
          <label className="field-label" htmlFor="login-password">
            Password
          </label>
          <Link className="text-link small-link" to="/forgot-password">
            Forgot password?
          </Link>
        </div>
        <PasswordField
          id="login-password"
          name="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button className="button button-primary button-full" disabled={isSubmitting}>
          {isSubmitting ? "Signing you in…" : "Sign in"}
          {!isSubmitting && <span aria-hidden="true">→</span>}
        </button>
      </form>

      <p className="form-bottom-note">
        New to Northstar? <Link className="text-link" to="/register">Create an account</Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
