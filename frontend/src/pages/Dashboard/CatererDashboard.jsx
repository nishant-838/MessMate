import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaUtensils, FaCommentDots, FaQrcode, FaUserSlash } from "react-icons/fa";

export default function CatererDashboard() {
  const cards = [
    { icon: <FaCommentDots size={40} />, title: "Feedback", path: "/caterer/feedback" },
    { icon: <FaUtensils size={40} />, title: "Meals", path: "/caterer/meals" },
    { icon: <FaQrcode size={40} />, title: "QR Verification", path: "/caterer/qr" },
    { icon: <FaUserSlash size={40} />, title: "Skipped Meals", path: "/caterer/skipmeals" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white">
      {/* Header */}
      <header className="text-center py-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 text-transparent bg-clip-text">
          Caterer Dashboard
        </h1>
        <p className="text-gray-400 mt-2">Manage your mess operations effectively</p>
      </header>

      {/* Cards Section */}
      <main className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-12 py-8">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 p-6 text-center cursor-pointer transition"
          >
            <Link to={card.path} className="flex flex-col items-center space-y-4">
              <div className="text-pink-400">{card.icon}</div>
              <h2 className="text-xl font-semibold">{card.title}</h2>
            </Link>
          </motion.div>
        ))}
      </main>

      {/* Footer */}
      <footer className="bg-white/5 border-t border-white/10 py-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} MessMate | Caterer Dashboard
      </footer>
    </div>
  );
}
