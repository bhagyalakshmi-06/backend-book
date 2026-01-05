const jwt = require("jsonwebtoken");
const User = require("../models/User");

// 🔐 USER AUTH MIDDLEWARE
const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Admin token payload might only have role/email
    if (decoded.role === "admin") {
      req.user = { role: "admin", email: decoded.email };
      return next();
    }

    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(401).json({ message: "User not found" });

    req.user = user; // full user object
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// 🔐 ADMIN MIDDLEWARE
const adminMiddleware = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Admins only" });
  }
  next();
};

module.exports = { authMiddleware, adminMiddleware };
