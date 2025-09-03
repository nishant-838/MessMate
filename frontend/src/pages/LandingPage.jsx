import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 flex items-center justify-center text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute w-[500px] h-[500px] bg-purple-600/20 blur-[150px] rounded-full -top-40 -left-40 animate-pulse"></div>
        <div className="absolute w-[500px] h-[500px] bg-blue-600/20 blur-[150px] rounded-full -bottom-40 -right-40 animate-pulse"></div>
      </div>

      {/* Glass Container */}
      <motion.div
        className="relative z-10 p-10 rounded-2xl bg-white/10 backdrop-blur-md shadow-2xl text-center max-w-lg w-full border border-white/20"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <h1 className="text-4xl font-extrabold tracking-widest mb-6 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-400 to-blue-500">
          Welcome to Smart Mess
        </h1>
        <p className="text-gray-300 mb-8">
          A modern solution for managing meals, feedbacks, transactions, and QR-based entries.
        </p>

        {/* Buttons with Shining Effect */}
        <div className="flex flex-col gap-4">
          <ShinyButton to="/login">Login</ShinyButton>
          <ShinyButton to="/signup">Register</ShinyButton>
        </div>
      </motion.div>
    </div>
  );
}

// ✅ Shiny Mirror Effect Button
function ShinyButton({ to, children }) {
  return (
    <Link
      to={to}
      className="relative group inline-flex items-center justify-center px-6 py-3 text-lg font-medium overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg"
    >
      <span className="relative z-10">{children}</span>
      <div className="absolute inset-0 bg-white/30 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></div>
    </Link>
  );
}
