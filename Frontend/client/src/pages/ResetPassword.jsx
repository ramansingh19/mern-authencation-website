import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";
import api, { getApiError } from "../lib/api";

function ResetPassword() {
  const { token = "" } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const hasValidToken = /^[a-f0-9]{64}$/i.test(token);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (
      Array.from(password).length < 8 ||
      new TextEncoder().encode(password).length > 72
    ) {
      setError("Use at least 8 characters and no more than 72 bytes.");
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
      setError(getApiError(requestError, "This reset link is invalid or expired. Request a new one."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout eyebrow="Set a new password">
      <div className="form-heading">
        <h1>Choose a new password</h1>
        <p>Use at least 8 characters and choose a password you haven’t used before.</p>
      </div>

      {!hasValidToken ? (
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
            <PasswordField
              id="reset-password"
              name="password"
              autoComplete="new-password"
              placeholder="Create a new password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <p className="field-hint">At least 8 characters.</p>

            <label className="field-label" htmlFor="reset-confirm-password">
              Confirm new password
            </label>
            <PasswordField
              id="reset-confirm-password"
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="Enter your password again"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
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
