// src/pages/About.jsx
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-black to-indigo-900 text-white p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="group relative max-w-3xl w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-10 overflow-hidden"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
      >
        {/* ✨ Shining effect */}
        <span className="pointer-events-none absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-r from-transparent via-white/20 to-transparent rotate-45 opacity-0 group-hover:opacity-100 animate-shine" />

        <h1 className="text-4xl font-extrabold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400">
          🍴 About MessMate
        </h1>

        <p className="text-gray-300 text-lg leading-relaxed mb-6 text-center">
          <span className="font-semibold text-pink-400">MessMate</span> is your
          all-in-one solution to simplify and improve the mess experience for
          students and caterers. From viewing daily menus, rating meals, and
          skipping meals in advance, to providing real-time feedback — MessMate
          brings transparency, convenience, and efficiency to campus dining.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-center">
          <div className="relative group p-4 bg-white/5 rounded-xl border border-white/10 overflow-hidden">
            <span className="pointer-events-none absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-r from-transparent via-white/20 to-transparent rotate-45 opacity-0 group-hover:opacity-100 animate-shine" />
            <h2 className="text-xl font-bold text-yellow-300 mb-2">🎯 Our Goal</h2>
            <p className="text-gray-400 text-sm">
              To reduce food wastage, improve quality, and enhance student
              satisfaction with data-driven insights.
            </p>
          </div>

          <div className="relative group p-4 bg-white/5 rounded-xl border border-white/10 overflow-hidden">
            <span className="pointer-events-none absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-r from-transparent via-white/20 to-transparent rotate-45 opacity-0 group-hover:opacity-100 animate-shine" />
            <h2 className="text-xl font-bold text-pink-300 mb-2">⚡ Features</h2>
            <p className="text-gray-400 text-sm">
              Meal ratings, feedback, QR verification, skipped meal tracking, and
              detailed analytics for caterers.
            </p>
          </div>
        </div>

        <p className="mt-8 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} MessMate · Built with 💙 for better mess
          management
        </p>
      </motion.div>
    </motion.div>
  );
}
