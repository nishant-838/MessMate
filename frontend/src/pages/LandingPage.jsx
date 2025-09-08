import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white overflow-hidden flex flex-col">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute w-[500px] h-[500px] bg-purple-600/20 blur-[150px] rounded-full -top-40 -left-40 animate-pulse"></div>
        <div className="absolute w-[500px] h-[500px] bg-blue-600/20 blur-[150px] rounded-full -bottom-40 -right-40 animate-pulse"></div>
      </div>

      {/* Navbar */}
      <nav className="relative z-20 flex justify-between items-center px-10 py-6 bg-white/5 backdrop-blur-md border-b border-white/10 shadow-md">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 shadow-lg flex items-center justify-center text-2xl font-bold">
            M
          </div>
          <h1 className="text-2xl font-extrabold tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-300 to-blue-400">
            MessMate
          </h1>
        </div>

        {/* Login/Register Buttons */}
        <div className="flex space-x-4">
          <ShinyButton to="/login">Login</ShinyButton>
          <ShinyButton to="/signup">Register</ShinyButton>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 md:px-20 flex-grow"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400">
          Welcome to Smart Mess
        </h2>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10">
          <span className="font-semibold text-purple-300">MessMate</span> is your all-in-one
          platform to manage <span className="text-pink-400">daily menus</span>, 
          rate meals, skip unwanted meals to reduce <span className="text-blue-400">food wastage</span>, 
          and track your <span className="text-purple-300">transactions</span> — all with 
          <span className="text-yellow-300"> QR-based entries</span>.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6">
          <ShinyButton to="/features">Explore Features</ShinyButton>
          <ShinyButton to="/about">Learn More</ShinyButton>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="relative z-20 bg-white/5 backdrop-blur-md border-t border-white/10 shadow-inner px-10 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Left - Copyright */}
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} MessMate. All rights reserved.
          </p>

          {/* Middle - Links */}
          <div className="flex space-x-6 text-sm text-gray-300">
            <Link to="/about" className="hover:text-pink-400 transition">About</Link>
            <Link to="/contact" className="hover:text-purple-400 transition">Contact</Link>
            <Link to="/privacy" className="hover:text-blue-400 transition">Privacy</Link>
          </div>

          {/* Right - Social Icons */}
          <div className="flex space-x-4 text-gray-400 text-lg">
            <a href="#" className="hover:text-blue-500 transition"><FaFacebook /></a>
            <a href="#" className="hover:text-sky-400 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-pink-500 transition"><FaInstagram /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ✅ Shiny Mirror Effect Button with Router Link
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
