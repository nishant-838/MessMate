import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUtensils,
  FaBullhorn,
  FaQrcode,
  FaUserSlash,
  FaStar,
  FaPlus,
  FaEllipsisV,
} from "react-icons/fa";

export default function CatererDashboard() {
  const navigate = useNavigate();
  const [openQuick, setOpenQuick] = useState(false);

  const stats = [
    { label: "Today's Meals", value: 5 },
    { label: "Skipped", value: 8 },
    { label: "Claims", value: 123 },
  ];

  const cards = [
    {
      icon: <FaBullhorn />,
      title: "Announcements",
      path: "/caterer/announce",
      description:
        "Create and manage announcements — meal updates, special notes, or emergency alerts.",
      color: "from-pink-500 to-purple-500",
    },
    {
      icon: <FaUtensils />,
      title: "Meals",
      path: "/caterer/meals",
      description:
        "Add, edit, or remove daily meals. Define items, costs, and meal types quickly.",
      color: "from-yellow-400 to-orange-500",
    },
    {
      icon: <FaQrcode />,
      title: "Generate QR",
      path: "/caterer/qr",
      description:
        "Generate secure session QR codes for students to claim meals without queues.",
      color: "from-cyan-400 to-blue-500",
    },
    {
      icon: <FaUserSlash />,
      title: "Skipped Meals",
      path: "/caterer/skipmeals",
      description:
        "See who skipped which meals and manage exceptions or refunds easily.",
      color: "from-red-400 to-pink-500",
    },
    {
      icon: <FaStar />,
      title: "Student Rating",
      path: "/caterer/rating",
      description:
        "Review feedback and ratings to iterate on popular meals and fix pain points.",
      color: "from-green-400 to-emerald-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white flex flex-col">
      {/* Header */}
      <header className="text-center mt-12 mb-10 px-6">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300">
          Caterer Dashboard
        </h1>
        <p className="text-gray-300 mt-2">
          Manage your mess operations with speed & flair.
        </p>
      </header>

      {/* Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 px-6 max-w-6xl mx-auto mb-10">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 flex justify-between items-center"
          >
            <div>
              <div className="text-gray-400 text-sm">{s.label}</div>
              <div className="text-2xl font-bold">{s.value}</div>
            </div>
            <div className="text-pink-400 text-3xl">
              <FaUtensils />
            </div>
          </motion.div>
        ))}
      </section>

      {/* Cards */}
      <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 px-6 max-w-6xl mx-auto">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            onClick={() => navigate(card.path)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="relative group bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-md border border-white/20 cursor-pointer overflow-hidden"
          >
            {/* Gradient stripe */}
            <div
              className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.color} opacity-80`}
              style={{ filter: "blur(8px)" }}
            />

            <div className="flex flex-col items-center text-center z-10 relative">
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className="text-4xl mb-3 text-pink-400"
              >
                {card.icon}
              </motion.div>
              <h2 className="text-lg font-semibold mb-2">{card.title}</h2>
              <p className="text-gray-300 text-sm">{card.description}</p>
            </div>

            {/* Soft glow */}
            <div
              className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full opacity-10"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.08), transparent 40%)",
              }}
            />
          </motion.div>
        ))}
      </main>

      {/* Footer */}
      <footer className="mt-auto py-4 text-center text-gray-400 text-sm bg-black/40 backdrop-blur-md">
        © {new Date().getFullYear()} MessMate | Caterer Dashboard
      </footer>

      {/* Floating Quick Actions */}
      {/* <div className="fixed right-6 bottom-6 z-50">
        <div className="relative">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpenQuick((s) => !s)}
            className="flex items-center gap-3 bg-gradient-to-br from-pink-500 to-purple-500 text-white px-4 py-3 rounded-full shadow-2xl border border-white/20"
          >
            <FaPlus />
            <span className="hidden md:inline">Quick Actions</span>
            <FaEllipsisV className="ml-2 opacity-80" />
          </motion.button>

          {openQuick && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="absolute right-0 mt-3 w-48 bg-white/10 border border-white/20 rounded-lg shadow-2xl py-2 backdrop-blur-md"
            >
              <button
                onClick={() => navigate("/caterer/qr")}
                className="w-full text-left px-4 py-2 text-sm hover:bg-white/20 transition-colors"
              >
                Generate QR
              </button>
              <button
                onClick={() => navigate("/caterer/meals/new")}
                className="w-full text-left px-4 py-2 text-sm hover:bg-white/20 transition-colors"
              >
                Add New Meal
              </button>
              <button
                onClick={() => navigate("/caterer/skipmeals")}
                className="w-full text-left px-4 py-2 text-sm hover:bg-white/20 transition-colors"
              >
                Manage Skips
              </button>
            </motion.div>
          )}
        </div>
      </div> */}
    </div>
  );
}
