// src/pages/Dashboard/StudentDashboard.jsx
import React, { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../api"; // Axios instance
import "../styles/StudentDashboard.css";

const StudentDashboard = () => {
  const [meals, setMeals] = useState([]);
  const [balance, setBalance] = useState(0);

  const fetchMeals = async () => {
    try {
      const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
      const { data } = await api.get(`/meals?date=${today}`);
      setMeals(data);
    } catch (error) {
      console.error("Error fetching meals:", error);
    }
  };

  const fetchBalance = async () => {
    // Assuming user info is in localStorage after login
    const user = JSON.parse(localStorage.getItem("user"));
    setBalance(user?.messBalance || 0);
  };

  useEffect(() => {
    fetchMeals();
    fetchBalance();
  }, []);

  const handleSkipMeal = async (mealId) => {
    try {
      await api.post(`/skipMeal/${mealId}`);
      alert("Meal skipped successfully!");
      fetchMeals();
    } catch (error) {
      console.error(error);
      alert("Failed to skip meal.");
    }
  };

  return (
    <DashboardLayout>
      <h1>Welcome, Student!</h1>
      <p>Mess Balance: ₹{balance}</p>
      <table className="meals-table">
        <thead>
          <tr>
            <th>Meal Type</th>
            <th>Items</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {meals.map((meal) => (
            <tr key={meal._id}>
              <td>{meal.mealType}</td>
              <td>{meal.items.join(", ")}</td>
              <td>
                <button
                  className="skip-btn"
                  onClick={() => handleSkipMeal(meal._id)}
                >
                  Skip Meal
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </DashboardLayout>
  );
};

export default StudentDashboard;
