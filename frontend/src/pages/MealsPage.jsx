import { useEffect, useState } from "react";
import api from "../../api.js";
import { motion } from "framer-motion";

export default function MealsPage() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newMeal, setNewMeal] = useState({ mealType: "", items: "", date: "" });

  // Editing state
  const [editingMeal, setEditingMeal] = useState(null);
  const [updatedMeal, setUpdatedMeal] = useState({ mealType: "", items: "", date: "" });

  // Fetch all meals
  const fetchMeals = async () => {
    try {
      const res = await api.get("/meals");
      setMeals(res.data);
    } catch (err) {
      console.error("Error fetching meals:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  // Add new meal
  const handleAddMeal = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/meals", {
        mealType: newMeal.mealType,
        items: newMeal.items.split(","), // convert string → array
        date: newMeal.date,
      });
      setMeals([...meals, res.data]);
      setNewMeal({ mealType: "", items: "", date: "" });
    } catch (err) {
      console.error("Error adding meal:", err);
    }
  };

  // Delete meal
  const handleDelete = async (id) => {
    try {
      await api.delete(`/meals/${id}`);
      setMeals(meals.filter((m) => m._id !== id));
    } catch (err) {
      console.error("Error deleting meal:", err);
    }
  };

  // Update meal
  const handleUpdateMeal = async (id) => {
    try {
      const res = await api.put(`/meals/${id}`, {
        mealType: updatedMeal.mealType,
        items: updatedMeal.items.split(","),
        date: updatedMeal.date,
      });
      alert(res.data.message);
      fetchMeals();
      setEditingMeal(null);
      setUpdatedMeal({ mealType: "", items: "", date: "" });
    } catch (err) {
      console.error("Error updating meal:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white">
        <p className="animate-pulse text-lg">Loading meals...</p>
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-indigo-900 via-black to-gray-900 text-white p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="text-4xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-blue-400 to-purple-400">
        Caterer Meal Management
      </h1>

      {/* Add Meal Form */}
      <form
        onSubmit={handleAddMeal}
        className="p-6 bg-white/10 rounded-xl border border-white/20 shadow-md mb-10 space-y-4"
      >
        <h2 className="text-2xl font-bold mb-4">Add a New Meal</h2>

        <div>
          <label className="block mb-1">Meal Type</label>
          <select
            className="w-full p-2 rounded bg-gray-800 text-white"
            value={newMeal.mealType}
            onChange={(e) => setNewMeal({ ...newMeal, mealType: e.target.value })}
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
          <label className="block mb-1">Items (comma separated)</label>
          <input
            type="text"
            className="w-full p-2 rounded bg-gray-800 text-white"
            placeholder="e.g. Rice, Dal, Paneer"
            value={newMeal.items}
            onChange={(e) => setNewMeal({ ...newMeal, items: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block mb-1">Date</label>
          <input
            type="date"
            className="w-full p-2 rounded bg-gray-800 text-white"
            value={newMeal.date}
            onChange={(e) => setNewMeal({ ...newMeal, date: e.target.value })}
            required
          />
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-green-500 rounded-lg text-black font-semibold hover:bg-green-400"
        >
          Add Meal
        </button>
      </form>

      {/* Display Meals */}
      {meals.length === 0 ? (
        <p className="text-gray-400 text-lg">No meals added yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {meals.map((meal) => (
            <motion.div
              key={meal._id}
              className="p-6 bg-white/10 rounded-xl border border-white/20 shadow-md"
              whileHover={{ scale: 1.03 }}
            >
              {editingMeal === meal._id ? (
                <>
                  <h3 className="text-lg font-bold mb-2">Edit Meal</h3>
                  <select
                    className="w-full p-2 rounded bg-gray-800 text-white mb-2"
                    value={updatedMeal.mealType}
                    onChange={(e) => setUpdatedMeal({ ...updatedMeal, mealType: e.target.value })}
                  >
                    <option value="">Select Meal</option>
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="dinner">Dinner</option>
                    <option value="snacks">Snacks</option>
                  </select>

                  <input
                    type="text"
                    className="w-full p-2 rounded bg-gray-800 text-white mb-2"
                    value={updatedMeal.items}
                    onChange={(e) => setUpdatedMeal({ ...updatedMeal, items: e.target.value })}
                  />

                  <input
                    type="date"
                    className="w-full p-2 rounded bg-gray-800 text-white mb-2"
                    value={updatedMeal.date}
                    onChange={(e) => setUpdatedMeal({ ...updatedMeal, date: e.target.value })}
                  />

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleUpdateMeal(meal._id)}
                      className="px-4 py-2 bg-green-500 text-black rounded-lg font-semibold"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingMeal(null)}
                      className="px-4 py-2 bg-gray-500 text-black rounded-lg font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-xl font-bold capitalize">{meal.mealType}</h3>
                  <p className="text-gray-300 mt-2">{meal.items.join(", ")}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    {new Date(meal.date).toLocaleDateString()}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Uploaded by: {meal.uploadedBy?.fullName || "Unknown"} ({meal.uploadedBy?.role})
                  </p>

                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => {
                        setEditingMeal(meal._id);
                        setUpdatedMeal({
                          mealType: meal.mealType,
                          items: meal.items.join(", "),
                          date: meal.date.split("T")[0],
                        });
                      }}
                      className="px-4 py-2 bg-blue-500 text-black font-semibold rounded-lg hover:bg-blue-400"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(meal._id)}
                      className="px-4 py-2 bg-red-500 text-black font-semibold rounded-lg hover:bg-red-400"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
