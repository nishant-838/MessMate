import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";

// Import dashboards
import AdminDashboard from "./pages/Dashboard/AdminDashboard";
import CatererDashboard from "./pages/Dashboard/CatererDashboard";
import StudentDashboard from "./pages/Dashboard/StudentDashboard";
import Feedback from "./pages/Feedback";
import SkipMeal from "./pages/SkipMeal";
import MealsPage from "./pages/MealsPage";
import StSkipMeal from "./pages/StSkipMeal"

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/caterer/feedback" element={<Feedback />} />
        <Route path="/caterer/skipmeals" element={<SkipMeal />} />
        <Route path="/caterer/meals" element={<MealsPage />} />
        <Route path="/student/skipmeal" element={<StSkipMeal />} />
        {/* Dashboards */}
        <Route path="/dashboard/admin" element={<AdminDashboard />} />
        <Route path="/dashboard/caterer" element={<CatererDashboard />} />
        <Route path="/dashboard/student" element={<StudentDashboard />} />
      </Routes>
    </Router>
  );
}
