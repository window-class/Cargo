import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Manager from "../models/Manager.js";

const buildToken = (manager) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }

  return jwt.sign(
    {
      id: manager._id.toString(),
      UserName: manager.UserName,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
  );
};

const sendAuth = (res, manager, statusCode = 200) => {
  const token = buildToken(manager);

  res.status(statusCode).json({
    token,
    manager: {
      id: manager._id,
      UserName: manager.UserName,
      ProfileImage: manager.ProfileImage || "",
    },
  });
};

const isStrongPassword = (password) =>
  /[a-z]/.test(password) &&
  /[A-Z]/.test(password) &&
  /\d/.test(password) &&
  /[^A-Za-z0-9]/.test(password);

export const registerManager = async (req, res) => {
  try {
    const UserName = String(req.body.UserName || "").trim();
    const Password = String(req.body.Password || "");
    const ProfileImage = String(req.body.ProfileImage || "");

    if (!UserName || !Password) {
      return res.status(400).json({ message: "UserName and Password are required" });
    }

    if (Password.length < 8 || !isStrongPassword(Password)) {
      return res.status(400).json({
        message:
          "Password must be at least 8 characters and include uppercase, lowercase, number and symbol",
      });
    }

    const existing = await Manager.findOne({ UserName });
    if (existing) {
      return res.status(409).json({ message: "Manager UserName already exists" });
    }

    const hashedPassword = await bcrypt.hash(Password, 12);
    if (ProfileImage && !ProfileImage.startsWith("data:image/")) {
      return res.status(400).json({ message: "Profile image must be a valid image file" });
    }

    if (ProfileImage.length > 700000) {
      return res.status(400).json({ message: "Profile image is too large. Use an image under 500KB." });
    }

    const manager = await Manager.create({ UserName, Password: hashedPassword, ProfileImage });

    res.status(201).json({
      message: "Manager registered successfully. Please login.",
      manager: {
        id: manager._id,
        UserName: manager.UserName,
        ProfileImage: manager.ProfileImage || "",
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const loginManager = async (req, res) => {
  try {
    const UserName = String(req.body.UserName || "").trim();
    const Password = String(req.body.Password || "");

    if (!UserName || !Password) {
      return res.status(400).json({ message: "UserName and Password are required" });
    }

    const manager = await Manager.findOne({ UserName }).select("+Password");
    if (!manager) {
      return res.status(401).json({ message: "Invalid UserName or Password" });
    }

    const isMatch = await bcrypt.compare(Password, manager.Password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid UserName or Password" });
    }

    sendAuth(res, manager);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    const manager = await Manager.findById(req.manager.id).select("-Password");

    if (!manager) {
      return res.status(404).json({ message: "Manager not found" });
    }

    res.status(200).json({
      manager: {
        id: manager._id,
        UserName: manager.UserName,
        ProfileImage: manager.ProfileImage || "",
        createdAt: manager.createdAt,
        updatedAt: manager.updatedAt,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const changePassword = async (req, res) => {
  try {
    const CurrentPassword = String(req.body.CurrentPassword || "");
    const NewPassword = String(req.body.NewPassword || "");

    if (!CurrentPassword || !NewPassword) {
      return res.status(400).json({ message: "CurrentPassword and NewPassword are required" });
    }

    if (NewPassword.length < 8 || !isStrongPassword(NewPassword)) {
      return res.status(400).json({
        message:
          "NewPassword must be at least 8 characters and include uppercase, lowercase, number and symbol",
      });
    }

    const manager = await Manager.findById(req.manager.id).select("+Password");
    if (!manager) {
      return res.status(404).json({ message: "Manager not found" });
    }

    const isMatch = await bcrypt.compare(CurrentPassword, manager.Password);
    if (!isMatch) {
      return res.status(401).json({ message: "Current password is not correct" });
    }

    manager.Password = await bcrypt.hash(NewPassword, 12);
    await manager.save();

    sendAuth(res, manager);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
