import { useEffect, useState } from "react";
import api from "../../api.js"; // your axios instance
import { motion } from "framer-motion";

export default function SkipMeal() {
  const [skips, setSkips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkips = async () => {
      try {
        const res = await api.get("/skipmeals/");
        console.log(res.data);
        setSkips(res.data);
      } catch (err) {
        console.error("Error fetching skip meals:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSkips();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white">
        <p className="animate-pulse text-lg">Loading skip meals...</p>
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="text-4xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400">
        Skip Meals
      </h1>

      {skips.length === 0 ? (
        <p className="text-gray-400 text-lg">No skip meals recorded yet.</p>
      ) : (
        <div className="space-y-4">
          {skips.map((skip, index) => (
            <div
              key={index}
              className="p-6 bg-white/10 rounded-xl border border-white/20 shadow-md"
            >
              <p className="font-semibold text-lg">{skip.userName}</p>
              <p className="text-gray-300 capitalize">{skip.mealType}</p>
              <p className="text-sm text-gray-500 mt-2">
                {new Date(skip.date).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
