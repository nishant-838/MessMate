import express from "express";
import { addMeal, getMealsByDate ,updateMeal, deleteMeal,generateMealQR, verifyMealQR} from "../controllers/mealController.js";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Caterer/Admin → Upload meal
router.post("/", protect, authorizeRoles("caterer", "admin"), addMeal);

router.put("/:id", protect, authorizeRoles("caterer", "admin"), updateMeal);
router.delete("/:id", protect, authorizeRoles("caterer", "admin"), deleteMeal);

// Student → View meals (by date)
router.get("/", protect, getMealsByDate);

router.get("/qr", protect, authorizeRoles("student"), generateMealQR);
router.post("/verifyQR", protect, authorizeRoles("caterer", "admin"), verifyMealQR);

export default router;
