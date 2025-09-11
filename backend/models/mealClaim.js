import mongoose from "mongoose";

const mealClaimSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    meal: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Meal",
      required: true,
    },
    date: {
      type: String, // store "YYYY-MM-DD"
      required: true,
    },
  },
  { timestamps: true }
);

mealClaimSchema.index({ user: 1, meal: 1, date: 1 }, { unique: true });

const MealClaim = mongoose.model("MealClaim", mealClaimSchema);
export default MealClaim;
