import express from "express";
import {
  addMeal,
  getMealsByDate,
  updateMeal,
  deleteMeal,
  generateSessionQR,
  claimMeal,
} from "../controllers/mealController.js";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Caterer/Admin → Upload meal
router.post("/", protect, authorizeRoles("caterer", "admin"), addMeal);

// Caterer/Admin → Update or Delete meal
router.put("/:id", protect, authorizeRoles("caterer", "admin"), updateMeal);
router.delete("/:id", protect, authorizeRoles("caterer", "admin"), deleteMeal);

// Student + All → View meals
router.get("/", protect, getMealsByDate);

// Caterer/Admin → Generate QR for session
router.get("/sessionQR", protect, authorizeRoles("caterer", "admin"), generateSessionQR);

// Student → Claim meal by scanning QR
router.post("/claimMeal", protect, authorizeRoles("student"), claimMeal);

export default router;
