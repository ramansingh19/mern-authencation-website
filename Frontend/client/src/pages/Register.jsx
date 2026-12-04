import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";
import api, { getApiError } from "../lib/api";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (form.name.trim().length > 100) {
      setError("Your name must be 100 characters or fewer.");
      return;
    }
    if (
      form.password.length < 6 ||
      new TextEncoder().encode(form.password).length > 72 ||
      !/[A-Z]/.test(form.password)
    ) {
      setError("Use at least 6 characters, one uppercase letter, and no more than 72 bytes.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("The passwords don’t match. Please check and try again.");
      return;
    }

    setIsSubmitting(true);
    try {
      await api.post("/auth/register", {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      navigate("/login", {
        replace: true,
        state: { notice: "Your account is ready. Sign in to get started." },
      });
    } catch (requestError) {
      setError(getApiError(requestError, "We couldn’t create your account. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout eyebrow="GET STARTED">
      <div className="form-heading">
        <h1>Create your account</h1>
        <p>A few details and you’ll be ready to go.</p>
      </div>

      {error && (
        <div className="form-alert form-alert-error" role="alert">
          {error}
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="field-label" htmlFor="register-name">
          Full name
        </label>
        <input
          className="text-input"
          id="register-name"
          type="text"
          name="name"
          autoComplete="name"
          placeholder="e.g. Alex Morgan"
          maxLength={100}
          value={form.name}
          onChange={updateField}
          required
        />

        <label className="field-label" htmlFor="register-email">
          Email address
        </label>
        <input
          className="text-input"
          id="register-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          maxLength={254}
          value={form.email}
          onChange={updateField}
          required
        />

        <label className="field-label" htmlFor="register-password">
          Password
        </label>
        <PasswordField
          id="register-password"
          name="password"
          autoComplete="new-password"
          placeholder="Create a password"
          value={form.password}
          onChange={updateField}
        />
        <p className="field-hint">At least 6 characters, including one uppercase letter.</p>

        <label className="field-label" htmlFor="register-confirm-password">
          Confirm password
        </label>
        <PasswordField
          id="register-confirm-password"
          name="confirmPassword"
          autoComplete="new-password"
          placeholder="Enter your password again"
          value={form.confirmPassword}
          onChange={updateField}
        />

        <button className="button button-primary button-full" disabled={isSubmitting}>
          {isSubmitting ? "Creating account…" : "Create account"}
          {!isSubmitting && <span aria-hidden="true">→</span>}
        </button>
      </form>

      <p className="form-bottom-note">
        Already have an account? <Link className="text-link" to="/login">Sign in</Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
