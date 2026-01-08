const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  try {
    const authHeader = req.headers["authorization"];

    if (!authHeader) {
      return res.status(401).json({ success: false, message: "No token" });
    }

    // Expect: Bearer TOKEN
    const parts = authHeader.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer") {
      return res.status(401).json({ success: false, message: "Token format invalid" });
    }

    const token = parts[1].trim();

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "numro_secret"
    );

    req.admin = decoded;
    next();

  } catch (err) {
    console.log("ADMIN AUTH ERROR:", err.message);
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};
