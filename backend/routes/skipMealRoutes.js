import express from "express";
import { skipMeal, getMySkips, getAllSkips } from "../controllers/skipMealController.js";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Student: skip a meal
router.post("/", protect, authorizeRoles("student"), skipMeal);

// Student: view their own skipped meals
router.get("/my", protect, authorizeRoles("student"), getMySkips);

// Admin/Caterer: view all skipped meals
router.get("/", protect, authorizeRoles("admin", "caterer"), getAllSkips);

export default router;
