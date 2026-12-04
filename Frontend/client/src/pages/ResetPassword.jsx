import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import api, { getApiError } from "../lib/api";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token") || "";
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (
      password.length < 6 ||
      new TextEncoder().encode(password).length > 72 ||
      !/[A-Z]/.test(password)
    ) {
      setError("Use at least 6 characters, one uppercase letter, and no more than 72 bytes.");
      return;
    }
    if (password !== confirmPassword) {
      setError("The passwords don’t match. Please check and try again.");
      return;
    }

    setIsSubmitting(true);
    try {
      const { data } = await api.post("/auth/reset-password", { token, password });
      navigate("/login", {
        replace: true,
        state: { notice: data.message },
      });
    } catch (requestError) {
      setError(getApiError(requestError, "This link may have expired. Request a new reset link."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout eyebrow="SET A NEW PASSWORD">
      <div className="form-heading">
        <h1>Choose a new password</h1>
        <p>Make it memorable to you and difficult for anyone else to guess.</p>
      </div>

      {!token ? (
        <div className="form-alert form-alert-error" role="alert">
          This reset link is incomplete or invalid. <Link className="text-link" to="/forgot-password">Request another link</Link>.
        </div>
      ) : (
        <>
          {error && (
            <div className="form-alert form-alert-error" role="alert">
              {error}
            </div>
          )}
          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="field-label" htmlFor="reset-password">
              New password
            </label>
            <input
              className="text-input"
              id="reset-password"
              type="password"
              autoComplete="new-password"
              placeholder="Create a new password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <p className="field-hint">At least 6 characters, including one uppercase letter.</p>

            <label className="field-label" htmlFor="reset-confirm-password">
              Confirm new password
            </label>
            <input
              className="text-input"
              id="reset-confirm-password"
              type="password"
              autoComplete="new-password"
              placeholder="Enter your password again"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />
            <button className="button button-primary button-full" disabled={isSubmitting}>
              {isSubmitting ? "Updating password…" : "Reset password"}
              {!isSubmitting && <span aria-hidden="true">→</span>}
            </button>
          </form>
        </>
      )}

      <p className="form-bottom-note">
        Back to <Link className="text-link" to="/login">sign in</Link>
      </p>
    </AuthLayout>
  );
}

export default ResetPassword;
