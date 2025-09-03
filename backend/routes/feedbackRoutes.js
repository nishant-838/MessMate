import express from "express";
import { submitFeedback,getFeedbacks } from "../controllers/feedbackController.js";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("student"), submitFeedback);
router.get("/", protect, authorizeRoles("caterer", "admin"), getFeedbacks);

export default router;
