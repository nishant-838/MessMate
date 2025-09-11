import express from "express";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";
import {
  getAllAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} from "../controllers/AnnouncementContoller.js";

const router = express.Router();

// Get all announcements (accessible by students & caterer)
router.get("/",protect, authorizeRoles("student"), getAllAnnouncements);

// Create new announcement (Caterer only)
router.post("/", protect, authorizeRoles("caterer"), createAnnouncement);

// Update announcement (Caterer only)
router.put("/:id", protect, authorizeRoles("caterer"), updateAnnouncement);

// Delete announcement (Caterer only)
router.delete("/:id", protect, authorizeRoles("caterer"), deleteAnnouncement);

export default router;
