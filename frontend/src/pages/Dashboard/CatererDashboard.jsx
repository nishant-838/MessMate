// src/pages/Dashboard/CatererDashboard.jsx
import React, { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../api";
import "../../styles/CatererDashboard.css";

const CatererDashboard = () => {
  const [meals, setMeals] = useState([]);
  const [mealType, setMealType] = useState("breakfast");
  const [items, setItems] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const fetchMeals = async () => {
    try {
      const { data } = await api.get(`/meals`);
      setMeals(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  const handleAddMeal = async (e) => {
    e.preventDefault();
    try {
      const itemsArray = items.split(",").map((item) => item.trim());
      await api.post(`/meals`, { mealType, items: itemsArray, date });
      alert("Meal uploaded successfully!");
      setItems("");
      fetchMeals();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Error uploading meal");
    }
  };

  return (
    <DashboardLayout>
      <h1>Caterer Dashboard</h1>

      <section className="upload-meal">
        <h2>Upload Meal</h2>
        <form onSubmit={handleAddMeal}>
          <label>
            Meal Type:
            <select value={mealType} onChange={(e) => setMealType(e.target.value)}>
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
              <option value="snacks">Snacks</option>
            </select>
          </label>
          <label>
            Items (comma separated):
            <input
              type="text"
              value={items}
              onChange={(e) => setItems(e.target.value)}
              placeholder="Eggs, Toast, Juice"
            />
          </label>
          <label>
            Date:
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <button type="submit">Upload Meal</button>
        </form>
      </section>

      <section className="meals-table-section">
        <h2>Meals Uploaded</h2>
        <table className="meals-table">
          <thead>
            <tr>
              <th>Meal Type</th>
              <th>Items</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {meals.map((meal) => (
              <tr key={meal._id}>
                <td>{meal.mealType}</td>
                <td>{meal.items.join(", ")}</td>
                <td>{new Date(meal.date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </DashboardLayout>
  );
};

export default CatererDashboard;
