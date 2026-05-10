import jwt from "jsonwebtoken";
import Manager from "../models/Manager.js";

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

    if (!token) {
      return res.status(401).json({ message: "Access denied. Login is required." });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: "JWT_SECRET is not configured" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const manager = await Manager.findById(decoded.id).select("_id UserName ProfileImage");

    if (!manager) {
      return res.status(401).json({ message: "Token owner no longer exists" });
    }

    req.manager = {
      id: manager._id.toString(),
      UserName: manager.UserName,
      ProfileImage: manager.ProfileImage || "",
    };

    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Session expired. Login again." });
    }

    return res.status(401).json({ message: "Invalid authentication token" });
  }
};
