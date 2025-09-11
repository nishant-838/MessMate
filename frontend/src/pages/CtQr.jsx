import { useState, useEffect } from "react";
import api from "../../api.js";
import { motion } from "framer-motion";

export default function CatererQRGenerator() {
  const [meals, setMeals] = useState([]);
  const [selectedMeal, setSelectedMeal] = useState("");
  const [qrData, setQrData] = useState(null);
  const today = new Date().toISOString().split("T")[0]; // yyyy-mm-dd

  // 🔹 Fetch today's meals from backend
  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const res = await api.get(`/meals?date=${today}`);
        setMeals(res.data);
      } catch (err) {
        console.error("Error fetching meals:", err);
      }
    };
    fetchMeals();
  }, [today]);

  // 🔹 Generate QR for selected meal
  const generateQR = async () => {
    if (!selectedMeal) return alert("Please select a meal first!");

    try {
      const res = await api.get(`/meals/sessionQR?mealId=${selectedMeal}`);
      setQrData(res.data);
    } catch (err) {
      console.error("Error generating QR:", err);
      alert("Failed to generate QR. Check console for details.");
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-indigo-900 text-white p-10 flex flex-col items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="text-3xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-cyan-400">
        Caterer QR Generator
      </h1>

      {/* 🔹 Meal Selection */}
      <div className="bg-white/10 p-6 rounded-xl shadow-lg border border-white/20 w-full max-w-md mb-6">
        <label className="block text-lg font-bold mb-2">Select Meal</label>
        <select
          value={selectedMeal}
          onChange={(e) => setSelectedMeal(e.target.value)}
          className="w-full p-3 rounded-lg bg-black/40 border border-gray-600 text-white"
        >
          <option value="">-- Choose Meal --</option>

          {/* Meals fetched from backend */}
          {meals.length > 0
            ? meals.map((meal) => (
                <option key={meal._id} value={meal._id}>
                  {meal.mealType} ({meal.date})
                </option>
              ))
            : // fallback manual types
              ["breakfast", "lunch", "dinner", "snacks"].map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
        </select>

        <button
          onClick={generateQR}
          className="mt-4 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg shadow-md"
        >
          Generate QR
        </button>
      </div>

      {/* 🔹 QR Code Display */}
      {qrData && (
        <div className="bg-white/10 p-6 rounded-xl border border-white/20 shadow-lg w-full max-w-md text-center">
          <h2 className="text-lg font-bold mb-4">Generated QR Code</h2>
          <img
            src={qrData.qrCode}
            alt="Meal QR"
            className="mx-auto mb-4 rounded-lg shadow-lg"
          />
          <p className="text-sm text-gray-300 break-all">
            Meal ID: {qrData.qrPayload.mealId}
          </p>
          {/* Optional: show today's date, but not from payload */}
          <p className="text-sm text-gray-400">Date: {today}</p>
        </div>
      )}
    </motion.div>
  );
}
