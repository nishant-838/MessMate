import express from "express";
import { getProfile, updateProfile } from "../controllers/profileController.js";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Student can get & update their own profile
router.route("/")
  .get(protect, authorizeRoles("student"), getProfile)
  .put(protect, authorizeRoles("student"), updateProfile);

export default router;
