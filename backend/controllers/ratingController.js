import Rating from "../models/Rating.js";

// Add/Update rating
export const rateMeal = async (req, res) => {
  try {
    const { mealId, rating } = req.body;

    let existing = await Rating.findOne({ meal: mealId, user: req.user._id });
    if (existing) {
      existing.rating = rating;
      await existing.save();
      return res.json({ message: "Rating updated", rating: existing });
    }

    const newRating = await Rating.create({ meal: mealId, user: req.user._id, rating });
    res.status(201).json({ message: "Meal rated", rating: newRating });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get average rating for a meal
export const getMealRatings = async (req, res) => {
  try {
    const { mealId } = req.params;
    const ratings = await Rating.find({ meal: mealId });

    const avg = ratings.length ? 
      ratings.reduce((a, b) => a + b.rating, 0) / ratings.length : 0;

    res.json({ averageRating: avg, totalRatings: ratings.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
