// src/pages/student/Rating.jsx
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import api from "../../api";

export default function RatingPage() {
  const [meals, setMeals] = useState([]);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [ratingInfo, setRatingInfo] = useState(null);
  const [userRating, setUserRating] = useState(0); 
  const [loading, setLoading] = useState(true);

  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  const fetchMeals = async () => {
    try {
      const res = await api.get(`/meals?date=${today}`);
      setMeals(res.data);
    } catch (err) {
      console.error("Error fetching meals:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchRatingInfo = async (mealId) => {
    try {
      const res = await api.get(`/ratings/${mealId}`);
      setRatingInfo(res.data);
    } catch (err) {
      console.error("Error fetching rating info:", err);
      setRatingInfo({ averageRating: 0, totalRatings: 0 });
    }
  };

  const handleRating = async (mealId, value) => {
    try {
      setUserRating(value);
      await api.post("/ratings", { mealId, rating: value });
      fetchRatingInfo(mealId);
    } catch (err) {
      console.error("Error submitting rating:", err);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  useEffect(() => {
    if (selectedMeal) {
      setUserRating(0);
      fetchRatingInfo(selectedMeal._id);
    }
  }, [selectedMeal]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white">
        <p className="animate-pulse text-lg">Loading today's meals...</p>
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen flex justify-center items-center bg-gradient-to-br from-gray-900 via-black to-indigo-900 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="w-full max-w-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
      >
        <h1 className="text-4xl font-extrabold text-center mb-8 bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-blue-400 to-purple-400">
          ⭐ Rate Today’s Meal
        </h1>

        {!selectedMeal ? (
          <div className="space-y-4">
            <p className="text-gray-300 text-center">
              Which meal would you like to rate for <b>{today}</b>?
            </p>
            <div className="grid grid-cols-2 gap-4 mt-4">
              {meals.map((meal) => (
                <motion.button
                  key={meal._id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold text-white shadow-lg"
                  onClick={() => {
                    setSelectedMeal(meal);
                    setRatingInfo(null);
                  }}
                >
                  {meal.mealType.charAt(0).toUpperCase() + meal.mealType.slice(1)}
                </motion.button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white capitalize mb-2">
              {selectedMeal.mealType}
            </h2>
            <p className="text-gray-300 mb-4">
              {selectedMeal.items.join(", ")}
            </p>

            {/* Stars */}
            <div className="flex justify-center space-x-3 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                  key={star}
                  size={36}
                  className={`cursor-pointer transition duration-200 ${
                    star <= (userRating || ratingInfo?.averageRating || 0)
                      ? "text-yellow-400"
                      : "text-gray-600"
                  } hover:scale-125`}
                  onClick={() => handleRating(selectedMeal._id, star)}
                />
              ))}
            </div>

            {/* Reset button */}
            <button
              className="mt-6 px-4 py-2 bg-red-500 rounded-lg text-white font-semibold hover:bg-red-400"
              onClick={() => {
                setSelectedMeal(null);
                setRatingInfo(null);
                setUserRating(0);
              }}
            >
              ← Choose another meal
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
