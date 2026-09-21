// Authentication and Role-Based Access Control (RBAC) Middleware

const JWT_SECRET = process.env.JWT_SECRET || "ferwaka-secret-jwt-key-2026";

function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    // For demo convenience, allow anonymous viewer role if not supplied
    req.user = { role: "VIEWER", name: "Guest User" };
    return next();
  }

  try {
    const jwt = require("jsonwebtoken");
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    return res.status(403).json({ error: "Invalid or expired token" });
  }
}

function requireRole(allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "Authentication required" });
    }

    if (allowedRoles.includes(req.user.role) || req.user.role === "SUPER_ADMIN") {
      return next();
    }

    return res.status(403).json({
      error: `Access denied. Requires one of roles: [${allowedRoles.join(", ")}]`,
      currentRole: req.user.role,
    });
  };
}

module.exports = {
  authenticateToken,
  requireRole,
  JWT_SECRET,
};
