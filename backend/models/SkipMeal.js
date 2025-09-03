import mongoose from "mongoose";

const skipMealSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  mealType: { type: String, enum: ["breakfast", "lunch", "dinner", "snacks"], required: true },
  date: { type: Date, required: true },
}, { timestamps: true });

const SkipMeal = mongoose.model("SkipMeal", skipMealSchema);
export default SkipMeal;
