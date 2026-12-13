const crypto = require("node:crypto");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userModels");
const {
  assertPasswordResetEmailConfigured,
  sendPasswordResetEmail,
} = require("../utils/emailService");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_MIN_LENGTH = 6;
const PASSWORD_MAX_BYTES = 72;
const RESET_PASSWORD_MIN_LENGTH = 8;
const PASSWORD_RESET_TTL_MS = 15 * 60 * 1000;
// This response is intentionally identical for existing and unknown emails.
const PASSWORD_RESET_MESSAGE =
  "If an account exists for that email, a password reset link will be sent.";

const normalizeEmail = (email) =>
  typeof email === "string" ? email.trim().toLowerCase() : "";

const isValidPassword = (password) =>
  typeof password === "string" &&
  password.length >= PASSWORD_MIN_LENGTH &&
  Buffer.byteLength(password, "utf8") <= PASSWORD_MAX_BYTES &&
  /[A-Z]/.test(password);

const isValidResetPassword = (password) =>
  typeof password === "string" &&
  Array.from(password).length >= RESET_PASSWORD_MIN_LENGTH &&
  Buffer.byteLength(password, "utf8") <= PASSWORD_MAX_BYTES;

const sendValidationError = (res, message) =>
  res.status(400).json({ success: false, message });


// Registartion 
const registerUser = async (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = normalizeEmail(body.email);
  const { password } = body;

  if (!name || !email || !password) {
    return sendValidationError(res, "Name, email, and password are required.");
  }
  if (name.length > 100) {
    return sendValidationError(res, "Name must be 100 characters or fewer.");
  }
  if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    return sendValidationError(res, "Please enter a valid email address.");
  }
  if (!isValidPassword(password)) {
    return sendValidationError(
      res,
      "Password must be at least 6 characters, contain an uppercase letter, and be no more than 72 bytes."
    );
  }

  try {
    const existingUser = await User.findOne({ email }).select("_id");
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 12),
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    if (error.name === "ValidationError") {
      return sendValidationError(
        res,
        Object.values(error.errors)
          .map((validationError) => validationError.message)
          .join(" ")
      );
    }

    console.error("Registration failed:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to register right now. Please try again later.",
    });
  }
};


// Login 
const loginUser = async (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const email = normalizeEmail(body.email);
  const { password } = body;

  if (!email || typeof password !== "string") {
    return sendValidationError(res, "Email and password are required.");
  }
  if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    return sendValidationError(res, "Please enter a valid email address.");
  }

  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret || Buffer.byteLength(jwtSecret, "utf8") < 32) {
    console.error("Login unavailable: JWT_SECRET must be at least 32 bytes.");
    return res.status(500).json({
      success: false,
      message: "Authentication is not configured correctly.",
    });
  }

  try {
    const user = await User.findOne({ email }).select("+password");
    const passwordHash =
      user?.password ||
      "$2a$12$C6UzMDM.H6dfI/e0MH/1A.5Zzwy.BUk6adkuaTwc1q1AemxiGqnWq";
    const passwordMatches = await bcrypt.compare(password, passwordHash);

    if (!user || !passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const token = jwt.sign(
      { sub: user._id.toString() },
      jwtSecret,
      { expiresIn: "15m" }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      expiresIn: 900,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login failed:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to log in right now. Please try again later.",
    });
  }
};


// Forget password 
const forgotPassword = async (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const email = normalizeEmail(body.email);

  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return sendValidationError(res, "Please enter a valid email address.");
  }

  try {
    assertPasswordResetEmailConfigured();
  } catch (configError) {
    console.error("Password reset unavailable:", configError.message);
    return res.status(500).json({
      success: false,
      message: "Unable to process the request right now. Please try again later.",
    });
  }

  try {
    const user = await User.findOne({ email });
    if (user) {
      const resetToken = crypto.randomBytes(32).toString("hex");
      const resetTokenHash = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex");
      // Only the hash is persisted; the raw token is delivered once by email.
      user.resetPasswordToken = resetTokenHash;
      user.resetPasswordExpires = new Date(Date.now() + PASSWORD_RESET_TTL_MS);
      await user.save();

      try {
        await sendPasswordResetEmail(email, resetToken);
      } catch (emailError) {
        console.error("Password reset email delivery failed:", emailError.message);
        try {
          await User.updateOne(
            { _id: user._id, resetPasswordToken: resetTokenHash },
            {
              $unset: {
                resetPasswordToken: 1,
                resetPasswordExpires: 1,
              },
            }
          );
        } catch (cleanupError) {
          console.error(
            "Unable to clear an undelivered password reset token:",
            cleanupError.message
          );
        }
      }
    }

    return res.status(200).json({
      success: true,
      message: PASSWORD_RESET_MESSAGE,
    });
  } catch (error) {
    console.error("Password reset request failed:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to process the request right now. Please try again later.",
    });
  }
};


//Reset
const resetPassword = async (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const { token, password } = body;

  if (
    typeof token !== "string" ||
    !/^[a-f0-9]{64}$/i.test(token) ||
    typeof password !== "string"
  ) {
    return sendValidationError(res, "A valid reset token and new password are required.");
  }
  if (!isValidResetPassword(password)) {
    return sendValidationError(
      res,
      "Password must be at least 8 characters and no more than 72 bytes."
    );
  }

  try {
    const resetTokenHash = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");
    // Atomically consume the valid, unexpired token with the password update.
    const result = await User.updateOne(
      {
        resetPasswordToken: resetTokenHash,
        resetPasswordExpires: { $gt: new Date() },
      },
      {
        $set: { password: await bcrypt.hash(password, 12) },
        $unset: {
          resetPasswordToken: 1,
          resetPasswordExpires: 1,
        },
      },
      { runValidators: true }
    );

    if (result.matchedCount === 0) {
      return sendValidationError(res, "This reset link is invalid or has expired.");
    }

    return res.status(200).json({
      success: true,
      message: "Password has been reset successfully.",
    });
  } catch (error) {
    console.error("Password reset failed:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to reset the password right now. Please try again later.",
    });
  }
};

const getCurrentUser = (req, res) =>
  res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  });

module.exports = {
  registerUser,
  loginUser,
  forgotPassword,
  resetPassword,
  getCurrentUser,
};
