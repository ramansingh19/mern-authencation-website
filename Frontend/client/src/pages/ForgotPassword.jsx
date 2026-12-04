import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import api, { getApiError } from "../lib/api";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setIsSubmitting(true);

    try {
      const { data } = await api.post("/auth/forgot-password", { email });
      setMessage(data.message);
    } catch (requestError) {
      setError(getApiError(requestError, "We couldn’t process your request. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout eyebrow="ACCOUNT RECOVERY">
      <div className="form-heading">
        <h1>Forgot your password?</h1>
        <p>Enter the email linked to your account and we’ll send a reset link.</p>
      </div>

      {message && (
        <div className="form-alert form-alert-success" role="status">
          {message}
        </div>
      )}
      {error && (
        <div className="form-alert form-alert-error" role="alert">
          {error}
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="field-label" htmlFor="forgot-email">
          Email address
        </label>
        <input
          className="text-input"
          id="forgot-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <button className="button button-primary button-full" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send reset link"}
          {!isSubmitting && <span aria-hidden="true">→</span>}
        </button>
      </form>

      <p className="form-bottom-note">
        Remembered your password? <Link className="text-link" to="/login">Back to sign in</Link>
      </p>
    </AuthLayout>
  );
}

export default ForgotPassword;
