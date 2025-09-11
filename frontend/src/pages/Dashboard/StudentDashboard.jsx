import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import {
  FaUtensils,
  FaBullhorn,
  FaStar,
  FaWallet,
  FaBan,
  FaQrcode,
  FaUserCircle,
} from "react-icons/fa";
import { motion } from "framer-motion";
import api from "../../../api.js";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  const dropdownRef = useRef(null); // 🔑 Ref for dropdown container

  // Fetch profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/profile");
        setProfile(res.data);
      } catch (err) {
        console.error("Failed to load profile", err);
      }
    };

    fetchProfile();
  }, []);

  // ✅ Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  // ✅ Logout function
  const handleLogout = () => {
    localStorage.removeItem("token"); // clear JWT
    setDropdownOpen(false);
    navigate("/login");
  };

  const sections = [
    {
      name: "Today's Menu",
      desc: "Check what’s being served in the mess today, meal by meal.",
      path: "/student/menu",
      icon: <FaUtensils className="text-4xl mb-3 text-yellow-300" />,
    },
    {
      name: "Rate Your Meal",
      desc: "Rate your meal and help improve food quality & service.",
      path: "/student/rating",
      icon: <FaStar className="text-4xl mb-3 text-purple-300" />,
    },
    {
      name: "Announcements",
      desc: "Stay updated with important mess announcements and alerts.",
      path: "/student/announcements",
      icon: <FaBullhorn className="text-4xl mb-3 text-green-300" />,
    },
    {
      name: "Smart QR",
      desc: "Scan your QR to verify meals quickly and securely.",
      path: "/student/smartqr",
      icon: <FaQrcode className="text-4xl mb-3 text-red-300" />,
    },
    {
      name: "Skip Meals",
      desc: "Skip meals in advance to save cost and avoid food wastage.",
      path: "/student/skipmeal",
      icon: <FaBan className="text-4xl mb-3 text-pink-300" />,
    },
    {
      name: "Balance Check",
      desc: "Keep track of your mess account balance instantly.",
      path: "/student/balance",
      icon: <FaWallet className="text-4xl mb-3 text-blue-300" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-black/40 backdrop-blur-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
          <Link
            to="/"
            className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent"
          >
            MessMate
          </Link>

          <div className="flex items-center space-x-6 text-sm font-medium relative">
            <Link
              to="/"
              className="hover:text-pink-400 transition-colors duration-200"
            >
              Home
            </Link>
            <Link
              to="/features"
              className="hover:text-pink-400 transition-colors duration-200"
            >
              Features
            </Link>
            <Link
              to="/about"
              className="hover:text-pink-400 transition-colors duration-200"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="hover:text-pink-400 transition-colors duration-200"
            >
              Contact
            </Link>

            {/* Profile Avatar */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="focus:outline-none"
              >
                {profile?.image ? (
                  <img
                    src={profile.image}
                    alt="Profile"
                    className="w-10 h-10 rounded-full object-cover border border-gray-300"
                  />
                ) : (
                  <FaUserCircle className="text-3xl text-gray-300 hover:text-white" />
                )}
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded-lg shadow-lg z-50">
                  <Link
                    to="/student/profile"
                    className="block px-4 py-2 hover:bg-gray-200"
                    onClick={() => setDropdownOpen(false)}
                  >
                    My Profile
                  </Link>
                  <Link
                    to="/student/change-password"
                    className="block px-4 py-2 hover:bg-gray-200"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Change Password
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-200"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Animated Heading */}
      <motion.h1
        className="text-5xl font-extrabold text-center mt-12 mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, type: "spring" }}
        whileHover={{
          scale: 1.05,
          textShadow: "0px 0px 15px rgba(255,255,255,0.9)",
        }}
      >
        Student Dashboard
      </motion.h1>

      {/* Grid of cards */}
      <motion.div
        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 px-6 max-w-6xl mx-auto w-full"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0, y: 50 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { staggerChildren: 0.2, duration: 0.8 },
          },
        }}
      >
        {sections.map((section, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0 },
            }}
            whileHover={{ scale: 1.05 }}
          >
            <Link
              to={section.path}
              className="relative group bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-md border border-white/20 flex flex-col items-center justify-center text-center overflow-hidden transition-transform"
            >
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                <div className="absolute w-2/3 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></div>
              </div>

              <div className="z-10 flex flex-col items-center">
                {section.icon}
                <h2 className="text-xl font-semibold mb-2">{section.name}</h2>
                <p className="text-sm text-gray-300">{section.desc}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Footer */}
      <footer className="mt-auto py-4 text-center text-gray-400 text-sm bg-black/40 backdrop-blur-md">
        © {new Date().getFullYear()} MessMate | Designed for Students
      </footer>
    </div>
  );
}
