import User from "../models/user.js";

// Check User (basic auth)
export const protect = async (req, res, next) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "User not authorized" });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    req.user = user; // attach user to request

    next();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Check Admin
export const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied (Admin only)" });
  }

  next();
};