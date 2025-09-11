import { useState, useEffect } from "react";
import api from "../../api.js"; // axios instance
import { motion } from "framer-motion";

export default function SkipMeal() {
  const [mealType, setMealType] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [skips, setSkips] = useState([]);
  const [message, setMessage] = useState("");

  // ✅ calculate tomorrow once
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  // Fetch student's skipped meals
  const fetchSkips = async () => {
    try {
      const res = await api.get("/skipmeals/my");
      setSkips(res.data);
    } catch (err) {
      console.error("Error fetching skips:", err);
    }
  };

  useEffect(() => {
    fetchSkips();
  }, []);

  // Submit skip meal request
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    // ✅ validate date
    if (date !== tomorrow) {
      setMessage("❌ Invalid date. You can only skip tomorrow's meal.");
      setLoading(false);
      return;
    }

    try {
      const res = await api.post("/skipmeals", { mealType, date });
      setMessage(res.data.message);
      setMealType("");
      setDate("");
      fetchSkips();
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Error skipping meal. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="text-3xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400">
        Skip a Meal
      </h1>

      {/* Skip Meal Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-md mb-10 space-y-4 max-w-md"
      >
        <div>
          <label className="block mb-2 font-medium">Meal Type</label>
          <select
            value={mealType}
            onChange={(e) => setMealType(e.target.value)}
            className="w-full p-3 rounded-lg text-black"
            required
          >
            <option value="">Select Meal</option>
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="snacks">Snacks</option>
          </select>
        </div>

        <div>
          <label className="block mb-2 font-medium">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full p-3 rounded-lg text-black"
            required
          />
          <p className="text-xs text-gray-400 mt-1">
            You can only skip meals for <span className="text-yellow-300">{tomorrow}</span>.
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-purple-500/50 disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Skip Meal"}
        </button>
      </form>

      {message && (
        <p className="mb-6 text-center text-yellow-300 font-medium">{message}</p>
      )}

      {/* Skipped Meals History */}
      <h2 className="text-2xl font-bold mb-4">My Skipped Meals</h2>
      {skips.length === 0 ? (
        <p className="text-gray-400">You haven’t skipped any meals yet.</p>
      ) : (
        <div className="space-y-4">
          {skips.map((skip, index) => (
            <div
              key={index}
              className="p-5 bg-white/10 rounded-xl border border-white/20 shadow-md flex justify-between items-center"
            >
              <div>
                <p className="font-semibold capitalize">{skip.mealType}</p>
                <p className="text-gray-300">
                  {new Date(skip.date).toDateString()}
                </p>
              </div>
              <span className="text-green-400 text-sm font-medium">
                Refunded ₹50
              </span>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
