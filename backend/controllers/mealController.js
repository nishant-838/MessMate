import Meal from "../models/Meal.js";
import QRCode from "qrcode";
import SkipMeal from "../models/SkipMeal.js";
import User from "../models/User.js";
import moment from "moment-timezone";
import MealClaim from "../models/mealClaim.js"; 
import Transaction from "../models/Transaction.js"; // ✅ add if you want logging

// Add a new meal (Caterer/Admin only)
export const addMeal = async (req, res) => {
  try {
    const { mealType, items, date } = req.body;

    const existingMeal = await Meal.findOne({ mealType, date });
    if (existingMeal) {
      return res.status(400).json({ message: "Meal already exists for this date & type" });
    }

    const meal = await Meal.create({
      mealType,
      items,
      date,
      uploadedBy: req.user._id,
    });

    res.status(201).json(meal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get meals by date (All roles)
export const getMealsByDate = async (req, res) => {
  try {
    const { date } = req.query;
    const query = date ? { date } : {};
    const meals = await Meal.find(query)
      .populate("uploadedBy", "fullName role")
      .sort({ mealType: 1 });

    res.json(meals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a meal (Caterer/Admin)
export const updateMeal = async (req, res) => {
  try {
    const meal = await Meal.findById(req.params.id);
    if (!meal) return res.status(404).json({ message: "Meal not found" });

    if (meal.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    meal.items = req.body.items || meal.items;
    meal.mealType = req.body.mealType || meal.mealType;
    meal.date = req.body.date || meal.date;
    await meal.save();

    res.json({ message: "Meal updated successfully", meal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a meal (Caterer/Admin)
export const deleteMeal = async (req, res) => {
  try {
    const meal = await Meal.findById(req.params.id);
    if (!meal) return res.status(404).json({ message: "Meal not found" });

    if (meal.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    await meal.deleteOne();
    res.json({ message: "Meal deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Caterer/Admin generates QR for a meal session
export const generateSessionQR = async (req, res) => {
  try {
    const { mealId } = req.query;
    const meal = await Meal.findById(mealId);
    if (!meal) return res.status(404).json({ message: "Meal not found" });

    const qrPayload = {
      mealId: meal._id.toString(),
      timestamp: Date.now(),  // Include generation timestamp
    };

    const qrCode = await QRCode.toDataURL(JSON.stringify(qrPayload));

    res.json({ qrCode, qrPayload });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Student scans QR and claims meal
export const claimMeal = async (req, res) => {
  try {
    const { mealId, timestamp } = req.body;

    // Validate QR expiration (e.g., valid for 10 minutes)
    const ageInMinutes = (Date.now() - timestamp) / (1000 * 60);
    if (ageInMinutes > 10) {
      return res.status(400).json({ message: "Expired QR code ❌" });
    }

    const meal = await Meal.findById(mealId);
    if (!meal) return res.status(404).json({ message: "Meal not found" });

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const todayStr = moment().tz("Asia/Kolkata").format("YYYY-MM-DD");

    const skipped = await SkipMeal.findOne({
      user: req.user._id,
      date: todayStr,
      mealType: meal.mealType,
    });

    if (skipped) {
      return res.status(400).json({ message: "Meal skipped ❌" });
    }

    const existingClaim = await MealClaim.findOne({
      user: req.user._id,
      meal: mealId,
      date: todayStr,
    });

    if (existingClaim) {
      return res.status(400).json({ message: "Meal already claimed ❌" });
    }

    await MealClaim.create({
      user: req.user._id,
      meal: mealId,
      date: todayStr,
    });

    const charge = 50;
    user.messBalance -= charge;
    await user.save();

    await Transaction.create({
      user: req.user._id,
      amount: -charge,
      type: "debit",
      description: `Meal charge for ${meal.mealType} on ${todayStr}`,
    });

    res.json({
      message: "Meal claimed ✅",
      student: user.fullName,
      balance: user.messBalance,
      meal: meal.mealType,
    });
  } catch (error) {
    console.error("Claim Meal Error:", error);
    res.status(500).json({ message: error.message });
  }
};
