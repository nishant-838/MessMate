import Meal from "../models/Meal.js";
import QRCode from "qrcode";
import SkipMeal from "../models/SkipMeal.js";

// @desc Add a new meal (Caterer/Admin only)
export const addMeal = async (req, res) => {
  try {
    const { mealType, items, date } = req.body;

    // Prevent duplicate meal upload for same date + type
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

// @desc Get meals by date (Student + all roles)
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

// @desc Update a meal (Caterer/Admin)
export const updateMeal = async (req, res) => {
  try {
    const meal = await Meal.findById(req.params.id);

    if (!meal) return res.status(404).json({ message: "Meal not found" });

    // Only uploader or admin can update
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

// @desc Delete a meal (Caterer/Admin)
export const deleteMeal = async (req, res) => {
  try {
    const meal = await Meal.findById(req.params.id);

    if (!meal) return res.status(404).json({ message: "Meal not found" });

    // Only uploader or admin can delete
    if (meal.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    await meal.deleteOne();
    res.json({ message: "Meal deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Generate QR for student meal
export const generateMealQR = async (req, res) => {
  try {
    const mealDate = new Date().toISOString().split("T")[0]; // only date
    const qrPayload = { userId: req.user._id, date: mealDate };

    // Convert JSON payload to QR code (base64 image)
    const qrCode = await QRCode.toDataURL(JSON.stringify(qrPayload));

    res.json({ qrCode });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Verify meal QR (scanned by caterer/admin)
export const verifyMealQR = async (req, res) => {
  try {
    const { userId, date } = req.body; // frontend sends decoded QR payload

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Check if student skipped this meal
    const skipped = await SkipMeal.findOne({ user: userId, date });
    if (skipped) {
      return res.status(400).json({ message: "Meal skipped ❌" });
    }

    res.json({ message: "Meal allowed ✅", student: user.name, balance: user.messBalance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

