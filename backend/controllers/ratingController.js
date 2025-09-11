import Rating from "../models/Rating.js";
import Meal from "../models/Meal.js";

// Add/Update rating (only for today's meal)
export const rateMeal = async (req, res) => {
  try {
    const { mealId, rating } = req.body;

    // Validate meal exists
    const meal = await Meal.findById(mealId);
    if (!meal) {
      return res.status(404).json({ message: "Meal not found" });
    }

    // Normalize today's date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Ensure rating is only for today's meal
    const mealDate = new Date(meal.date);
    mealDate.setHours(0, 0, 0, 0);
    if (mealDate.getTime() !== today.getTime()) {
      return res
        .status(400)
        .json({ message: "You can only rate today's meals" });
    }

    // Check if user already rated this meal today
    let existing = await Rating.findOne({
      meal: mealId,
      user: req.user._id,
      date: today,
    });

    if (existing) {
      existing.rating = rating;
      await existing.save();
      return res.json({ message: "Rating updated", rating: existing });
    }

    // Create new rating
    const newRating = await Rating.create({
      meal: mealId,
      user: req.user._id,
      rating,
      date: today,
    });

    res
      .status(201)
      .json({ message: "Meal rated successfully", rating: newRating });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get average rating for a meal
// Get average rating + distribution + percentage
export const getMealRatings = async (req, res) => {
  try {
    const { mealId } = req.params;

    const ratings = await Rating.find({ meal: mealId });

    if (!ratings.length) {
      return res.json({
        averageRating: 0,
        totalRatings: 0,
        distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
        percentages: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
      });
    }

    // Average
    const avg =
      ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length;

    // Count distribution
    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    ratings.forEach((r) => {
      distribution[r.rating] = (distribution[r.rating] || 0) + 1;
    });

    // Percentages
    const percentages = {};
    Object.keys(distribution).forEach((star) => {
      percentages[star] = (
        (distribution[star] / ratings.length) *
        100
      ).toFixed(1); // one decimal place
    });

    res.json({
      averageRating: avg,
      totalRatings: ratings.length,
      distribution,
      percentages,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
