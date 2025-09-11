// src/pages/Features.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaUtensils,
  FaRegStar,
  FaQrcode,
  FaCommentDots,
  FaUserSlash,
  FaWallet,
} from "react-icons/fa";

const features = [
  {
    icon: <FaUtensils className="text-yellow-400 text-4xl mb-3" />,
    title: "Daily Menu",
    desc: "View the updated daily menu with all dishes listed clearly.",
  },
  {
    icon: <FaRegStar className="text-pink-400 text-4xl mb-3" />,
    title: "Rate Meals",
    desc: "Give ratings to meals and help improve quality with feedback.",
  },
  {
    icon: <FaCommentDots className="text-purple-400 text-4xl mb-3" />,
    title: "Feedback System",
    desc: "Submit suggestions or complaints directly from the app.",
  },
  {
    icon: <FaQrcode className="text-green-400 text-4xl mb-3" />,
    title: "Smart QR",
    desc: "Scan QR to verify meal and avoid long queues in the mess.",
  },
  {
    icon: <FaUserSlash className="text-red-400 text-4xl mb-3" />,
    title: "Skip Meals",
    desc: "Skip meals in advance to save food and adjust your mess bill.",
  },
  {
    icon: <FaWallet className="text-blue-400 text-4xl mb-3" />,
    title: "Balance Check",
    desc: "Check your remaining mess card balance anytime.",
  },
];

export default function Features() {
  const [selected, setSelected] = useState(null);

  return (
    <motion.div
      className="min-h-screen flex flex-col bg-gradient-to-br from-black via-gray-900 to-purple-900 text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Main Content */}
      <motion.div
        className="flex-1 flex items-center justify-center p-10"
        initial={{ y: 30 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, type: "spring" }}
      >
        <div className="w-full max-w-6xl">
          <h1 className="text-5xl font-extrabold text-center mb-14 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400">
            ✨ Features
          </h1>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {features.map((f, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelected(f.title)}
                className="p-8 bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 text-center cursor-pointer group relative overflow-hidden"
              >
                {/* Mirror Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>

                {f.icon}
                <h2 className="text-2xl font-bold mb-2">{f.title}</h2>
                <p className="text-gray-300 text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-purple-800 to-gray-900 text-gray-300 py-6 text-center text-sm">
        © {new Date().getFullYear()} MessMate | Designed with ❤️ for Students
      </footer>

      {/* Login Required Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/70 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-gray-900 text-white p-8 rounded-2xl shadow-2xl border border-gray-700 max-w-sm text-center"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <h2 className="text-2xl font-bold mb-4">🔒 Login Required</h2>
              <p className="text-gray-300 mb-6">
                You must be logged in to access <br />{" "}
                <span className="font-bold text-yellow-400">{selected}</span>.
              </p>

              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => setSelected(null)}
                  className="px-6 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition"
                >
                  Close
                </button>
                <Link
                  to="/login"
                  className="px-6 py-2 rounded-lg bg-pink-500 hover:bg-pink-600 transition"
                >
                  Go to Login
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
