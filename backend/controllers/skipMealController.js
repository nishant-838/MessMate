import SkipMeal from "../models/SkipMeal.js";
import User from "../models/User.js";
import Transaction from "../models/Transaction.js";

// Skip a meal (must be 1 day before)
export const skipMeal = async (req, res) => {
  try {
    const { mealType, date } = req.body;

    if (!mealType || !date) {
      return res.status(400).json({ message: "Meal type and date are required" });
    }

    const mealDate = new Date(date);
    mealDate.setHours(0, 0, 0, 0); // normalize date

    // Must be at least 1 day before
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (mealDate <= today) {
      return res.status(400).json({ message: "Skip must be registered at least 1 day prior" });
    }

    // Check if already skipped
    const existing = await SkipMeal.findOne({
      user: req.user._id,
      mealType,
      date: mealDate,
    });
    if (existing) {
      return res.status(400).json({ message: "You already skipped this meal" });
    }

    // Refund amount (can make dynamic later)
    const refundAmount = 50;

    // Create SkipMeal record
    const skip = await SkipMeal.create({
      user: req.user._id,
      mealType,
      date: mealDate,
      refund: refundAmount,
    });

    // Update user balance
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $inc: { messBalance: refundAmount } },
      { new: true }
    );

    // Log transaction
    await Transaction.create({
      user: req.user._id,
      amount: refundAmount,
      type: "credit",
      description: `Refund for skipping ${mealType} on ${mealDate.toDateString()}`,
    });

    res.status(201).json({
      message: "Meal skipped & refund credited",
      skip,
      newBalance: user.messBalance,
    });
  } catch (error) {
    console.error("Skip Meal Error:", error);
    res.status(500).json({ message: "Server error while skipping meal" });
  }
};

// ✅ Student: Get all their skipped meals
export const getMySkips = async (req, res) => {
  try {
    const skips = await SkipMeal.find({ user: req.user._id }).sort({ date: -1 });
    res.json(skips);
  } catch (error) {
    console.error("Get My Skips Error:", error);
    res.status(500).json({ message: "Server error while fetching skips" });
  }
};

// ✅ Admin: Get all skipped meals
export const getAllSkips = async (req, res) => {
  try {
    const skips = await SkipMeal.find()
      .populate("user", "name email")
      .sort({ date: -1 });

    res.json(skips);
  } catch (error) {
    console.error("Get All Skips Error:", error);
    res.status(500).json({ message: "Server error while fetching all skips" });
  }
};
