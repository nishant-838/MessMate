import { useState, useEffect } from "react";
import api from "../../api.js"; // axios instance
import { motion } from "framer-motion";

export default function Meals() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0] // default today
  );
  const [error, setError] = useState("");

  // Fetch meals for the selected date
  const fetchMeals = async (selectedDate) => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/meals", {
        params: { date: selectedDate },
      });
      console.log(res.data);
      setMeals(res.data);
    } catch (err) {
      setError("⚠️ Failed to load meals. Try again later.");
      console.error("Error fetching meals:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeals(date);
  }, [date]);

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="text-3xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400">
        Today's Menu
      </h1>

      {/* Date Picker */}
      <div className="mb-6 max-w-xs">
        <label className="block mb-2 font-medium">Select Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-3 rounded-lg text-black"
        />
      </div>

      {/* Loading / Error */}
      {loading && (
        <p className="text-yellow-300 animate-pulse">Loading meals...</p>
      )}
      {error && <p className="text-red-400">{error}</p>}

      {/* Meals List */}
      {meals.length === 0 && !loading ? (
        <p className="text-gray-400">No meals found for this date.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {meals.map((meal) => (
            <motion.div
              key={meal._id}
              whileHover={{ scale: 1.02 }}
              className="p-6 bg-white/10 rounded-xl border border-white/20 shadow-md"
            >
              <h2 className="text-xl font-bold capitalize mb-2">
                {meal.mealType}
              </h2>
              <p className="text-gray-300">{meal.items || "No details"}</p>
              <p className="text-sm text-gray-500 mt-2">
                Uploaded by:{" "}
                <span className="text-pink-300">
                  {meal.uploadedBy?.fullName || "Unknown"}
                </span>{" "}
                ({meal.uploadedBy?.role})
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {new Date(meal.date).toDateString()}
              </p>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
