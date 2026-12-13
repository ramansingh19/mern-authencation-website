const nodemailer = require("nodemailer");

const getPasswordResetMailConfig = () => {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASS,
    SMTP_FROM,
    CLIENT_URL,
  } = process.env;
  const port = Number(SMTP_PORT);

  if (!SMTP_HOST || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP_HOST and a valid SMTP_PORT must be configured.");
  }
  if (!SMTP_USER || !SMTP_PASS || !CLIENT_URL) {
    throw new Error("SMTP credentials and CLIENT_URL must be configured.");
  }

  let clientUrl;
  try {
    clientUrl = new URL(CLIENT_URL);
  } catch {
    throw new Error("CLIENT_URL must be a valid absolute URL.");
  }
  if (!["http:", "https:"].includes(clientUrl.protocol)) {
    throw new Error("CLIENT_URL must use HTTP or HTTPS.");
  }

  return { SMTP_HOST, port, SMTP_USER, SMTP_PASS, SMTP_FROM, clientUrl };
};

const assertPasswordResetEmailConfigured = () => {
  getPasswordResetMailConfig();
};

const sendPasswordResetEmail = async (email, rawToken) => {
  const { SMTP_HOST, port, SMTP_USER, SMTP_PASS, SMTP_FROM, clientUrl } =
    getPasswordResetMailConfig();
  const resetUrl = new URL(
    `/reset-password/${rawToken}`,
    clientUrl
  ).toString();

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    // Implicit TLS is used on 465; other ports use STARTTLS.
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    tls: { minVersion: "TLSv1.2" },
  });

  await transporter.sendMail({
    from: SMTP_FROM || SMTP_USER,
    to: email,
    subject: "Reset your password",
    text: `Use this link to reset your password. It expires in 15 minutes:\n\n${resetUrl}`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #242424;">
        <h1>Reset your password</h1>
        <p>We received a request to reset your password.</p>
        <p>
          <a href="${resetUrl}" style="display: inline-block; padding: 12px 20px; border-radius: 6px; background: #214536; color: #ffffff; text-decoration: none;">
            Reset Password
          </a>
        </p>
        <p>This link expires in 15 minutes. If you did not request a password reset, you can ignore this email.</p>
      </div>
    `,
  });
};

module.exports = {
  assertPasswordResetEmailConfigured,
  sendPasswordResetEmail,
};
