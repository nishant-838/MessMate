import express from "express";
import { rateMeal, getMealRatings } from "../controllers/ratingController.js";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("student"), rateMeal);
router.get("/:mealId", protect,authorizeRoles("caterer"), getMealRatings);

export default router;
