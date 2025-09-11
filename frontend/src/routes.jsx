import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";

// Import dashboards
import AdminDashboard from "./pages/Dashboard/AdminDashboard";
import CatererDashboard from "./pages/Dashboard/CatererDashboard";
import StudentDashboard from "./pages/Dashboard/StudentDashboard";
import SkipMeal from "./pages/SkipMeal";
import MealsPage from "./pages/MealsPage";
import StSkipMeal from "./pages/StSkipMeal";
import Ctrannounce from "./pages/CtrAnnounce";
import StMenu from "./pages/stmenu";
import Profile from "./pages/profile";
import Rating from "./pages/Rating";
import CtrRating from "./pages/CtrRating";
import About from "./pages/about";
import Contact from "./pages/contact";
import Features from "./pages/features";
import Privacy from "./pages/privact";
import Announce from "./pages/announce";
import Password from "./pages/password";
import Balance from "./pages/balance";
import StQr from "./pages/stQr";
import CtQr from "./pages/CtQr";

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/features" element={<Features />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/student/profile" element={<Profile />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/caterer/announce" element={<Ctrannounce />} />
        <Route path="/caterer/skipmeals" element={<SkipMeal />} />
        <Route path="/caterer/meals" element={<MealsPage />} />
        <Route path="/caterer/rating" element={<CtrRating />} />
        <Route path="/student/skipmeal" element={<StSkipMeal />} />
        <Route path="/student/menu" element={<StMenu />} />
        <Route path="/student/rating" element={<Rating />} />
        <Route path="/student/announcements" element={<Announce />} />
        <Route path="/student/change-password" element={<Password />} />
        <Route path="/student/smartqr" element={<StQr />} />
        <Route path="/caterer/qr" element={<CtQr />} />
        <Route path="/student/balance" element={<Balance />} />

        {/* Dashboards */}
        <Route path="/dashboard/admin" element={<AdminDashboard />} />
        <Route path="/dashboard/caterer" element={<CatererDashboard />} />
        <Route path="/dashboard/student" element={<StudentDashboard />} />
      </Routes>
    </Router>
  );
}
