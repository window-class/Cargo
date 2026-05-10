import express from "express";
import {
  changePassword,
  getProfile,
  loginManager,
  registerManager,
} from "../controllers/authCont.js";
import { protect } from "../middleware/authMiddleware.js";

const authRouter = express.Router();

authRouter.post("/auth/register", registerManager);
authRouter.post("/auth/login", loginManager);
authRouter.get("/auth/me", protect, getProfile);
authRouter.put("/auth/change-password", protect, changePassword);

export default authRouter;
