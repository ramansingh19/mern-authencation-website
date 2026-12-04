const jwt = require("jsonwebtoken");
const User = require("../models/userModels");

const authMiddleware = async (req, res, next) => {
  const authorization = req.get("authorization") || "";
  const tokenMatch = authorization.match(/^Bearer\s+([^\s]+)$/i);

  if (!tokenMatch) {
    return res.status(401).json({
      success: false,
      message: "Authentication is required.",
    });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret || Buffer.byteLength(secret, "utf8") < 32) {
    console.error("Authentication unavailable: JWT_SECRET must be at least 32 bytes.");
    return res.status(500).json({
      success: false,
      message: "Authentication is not configured correctly.",
    });
  }

  let payload;
  try {
    payload = jwt.verify(tokenMatch[1], secret, { algorithms: ["HS256"] });
  } catch (error) {
    if (
      ["JsonWebTokenError", "TokenExpiredError", "NotBeforeError"].includes(
        error.name
      )
    ) {
      return res.status(401).json({
        success: false,
        message: "Your session is invalid or has expired. Please sign in again.",
      });
    }

    console.error("Authentication token verification failed:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to verify your session right now.",
    });
  }

  if (!payload || typeof payload === "string" || typeof payload.sub !== "string") {
    return res.status(401).json({
      success: false,
      message: "Your session is invalid or has expired. Please sign in again.",
    });
  }

  try {
    const user = await User.findById(payload.sub).select("_id name email role");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Your account is no longer available. Please sign in again.",
      });
    }

    req.user = user;
    return next();
  } catch (error) {
    console.error("Authenticated user lookup failed:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to verify your account right now.",
    });
  }
};

module.exports = authMiddleware;