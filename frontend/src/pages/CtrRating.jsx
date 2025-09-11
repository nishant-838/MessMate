// src/pages/caterer/CatererRatings.jsx
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../../api";

export default function CatererRatings() {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [meals, setMeals] = useState([]);
  const [ratings, setRatings] = useState({});
  const [loading, setLoading] = useState(false);

  // Fetch meals for the selected date
  const fetchMeals = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/meals?date=${date}`);
      setMeals(res.data);

      const ratingData = {};
      await Promise.all(
        res.data.map(async (meal) => {
          try {
            const r = await api.get(`/ratings/${meal._id}`);
            ratingData[meal._id] = r.data;
          } catch (err) {
            ratingData[meal._id] = {
              averageRating: 0,
              totalRatings: 0,
              distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
              percentages: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
            };
          }
        })
      );
      setRatings(ratingData);
    } catch (err) {
      console.error("Error fetching meals/ratings:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, [date]);

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-black to-purple-900 text-white p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="w-full max-w-5xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-10"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
      >
        <h1 className="text-4xl font-extrabold text-center mb-10 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400">
          📊 Meal Ratings Overview
        </h1>

        {/* Date Picker */}
        <div className="flex justify-center mb-10">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-4 py-2 rounded-lg bg-gray-800 border border-gray-600 text-white focus:ring-2 focus:ring-pink-400"
          />
        </div>

        {loading ? (
          <p className="text-center text-gray-400 animate-pulse">
            Loading meals & ratings...
          </p>
        ) : meals.length === 0 ? (
          <p className="text-center text-gray-400">No meals found for {date}</p>
        ) : (
          <div className="grid grid-cols-1 gap-12">
            {meals.map((meal) => {
              const rating = ratings[meal._id];
              if (!rating) return null;

              return (
                <motion.div
                  key={meal._id}
                  whileHover={{ scale: 1.02 }}
                  className="rounded-3xl p-8 bg-white/10 backdrop-blur-lg shadow-2xl border border-white/20"
                >
                  {/* Meal Title */}
                  <h2 className="text-2xl font-bold capitalize mb-2 bg-gradient-to-r from-yellow-400 to-pink-400 text-transparent bg-clip-text">
                    {meal.mealType}
                  </h2>
                  <p className="text-gray-300 text-sm mb-6 italic">
                    {meal.items.join(", ")}
                  </p>

                  {/* Avg + Total */}
                  <div className="mb-6 text-gray-300">
                    <span className="font-bold text-yellow-300 text-xl">
                      {rating.averageRating?.toFixed(1) || "0.0"}
                    </span>{" "}
                    average rating ·{" "}
                    <span className="text-pink-300 font-semibold">
                      {rating.totalRatings || 0}
                    </span>{" "}
                    votes
                  </div>

                  {/* Distribution Bars */}
                  <div className="space-y-3">
                    {[5, 4, 3, 2, 1].map((star) => {
                      const percentage =
                        parseFloat(rating.percentages?.[star]) || 0;
                      const count = rating.distribution?.[star] || 0;

                      return (
                        <div
                          key={star}
                          className="flex items-center space-x-3 text-gray-300"
                        >
                          <span className="w-6 text-right">{star}</span>
                          <div className="flex-1 bg-gray-700 rounded-full overflow-hidden">
                            <motion.div
                              className="bg-yellow-400 h-4"
                              initial={{ width: 0 }}
                              animate={{ width: `${percentage}%` }}
                              transition={{ duration: 0.8 }}
                            />
                          </div>
                          <span className="w-20 text-right text-sm text-gray-400">
                            {percentage}% ({count})
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
