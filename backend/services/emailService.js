const nodemailer = require("nodemailer");

const getPasswordResetMailConfig = () => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, FRONTEND_URL } =
    process.env;
  const port = Number(SMTP_PORT);

  if (!SMTP_HOST || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP_HOST and a valid SMTP_PORT must be configured.");
  }
  if (!SMTP_USER || !SMTP_PASS || !FRONTEND_URL) {
    throw new Error("SMTP credentials and FRONTEND_URL must be configured.");
  }

  let frontendUrl;
  try {
    frontendUrl = new URL(FRONTEND_URL);
  } catch {
    throw new Error("FRONTEND_URL must be a valid absolute URL.");
  }
  if (!["http:", "https:"].includes(frontendUrl.protocol)) {
    throw new Error("FRONTEND_URL must use HTTP or HTTPS.");
  }

  return { SMTP_HOST, port, SMTP_USER, SMTP_PASS, SMTP_FROM, frontendUrl };
};

const assertPasswordResetEmailConfigured = () => {
  getPasswordResetMailConfig();
};

const sendPasswordResetEmail = async (email, token) => {
  const { SMTP_HOST, port, SMTP_USER, SMTP_PASS, SMTP_FROM, frontendUrl } =
    getPasswordResetMailConfig();

  const resetUrl = new URL("/reset-password", frontendUrl);
  resetUrl.searchParams.set("token", token);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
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
    html: `<p>Use this link to reset your password. It expires in 15 minutes:</p><p><a href="${resetUrl}">Reset password</a></p>`,
  });
};

module.exports = {
  assertPasswordResetEmailConfigured,
  sendPasswordResetEmail,
};
