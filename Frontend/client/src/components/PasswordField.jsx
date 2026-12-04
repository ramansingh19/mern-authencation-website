import { useState } from "react";

function PasswordField({
  id,
  name,
  autoComplete,
  placeholder,
  value,
  onChange,
  required = true,
}) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="password-input-wrap">
      <input
        className="text-input password-input"
        id={id}
        type={isVisible ? "text" : "password"}
        name={name}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
      <button
        className="password-toggle"
        type="button"
        aria-label={isVisible ? "Hide password" : "Show password"}
        aria-pressed={isVisible}
        onClick={() => setIsVisible((visible) => !visible)}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          {isVisible ? (
            <>
              <path
                d="M3 3l18 18M10.6 10.7a2 2 0 0 0 2.7 2.7"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <path
                d="M9.9 5.2A10.7 10.7 0 0 1 12 5c5.5 0 9 7 9 7a16 16 0 0 1-3.1 3.9M6.2 6.3C3.9 8 3 12 3 12s3.5 7 9 7c1.1 0 2.1-.3 3-.7"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          ) : (
            <>
              <path
                d="M3 12s3.3-6 9-6 9 6 9 6-3.3 6-9 6-9-6-9-6Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.7" />
            </>
          )}
        </svg>
      </button>
    </div>
  );
}

export default PasswordField;
