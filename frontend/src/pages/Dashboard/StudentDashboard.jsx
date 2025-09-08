import { Link } from "react-router-dom";
import { FaUtensils, FaCommentDots, FaStar, FaWallet, FaBan } from "react-icons/fa";

export default function StudentDashboard() {
  const sections = [
    { name: "Skip Meals", path: "/student/skipmeal", icon: <FaBan className="text-4xl mb-3" /> },
    { name: "Today's Menu", path: "/student/menu", icon: <FaUtensils className="text-4xl mb-3" /> },
    { name: "Rate Your Meal", path: "/student/rating", icon: <FaStar className="text-4xl mb-3" /> },
    { name: "Feedback", path: "/student/feedback", icon: <FaCommentDots className="text-4xl mb-3" /> },
    { name: "Balance Check", path: "/student/balance", icon: <FaWallet className="text-4xl mb-3" /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white flex flex-col">
      <h1 className="text-4xl font-extrabold text-center mt-10 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300">
        Student Dashboard
      </h1>

      {/* Grid of cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 px-6 max-w-6xl mx-auto w-full">
        {sections.map((section, index) => (
          <Link
            key={index}
            to={section.path}
            className="relative group bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-md border border-white/20 
                       flex flex-col items-center justify-center text-center overflow-hidden 
                       transition-transform hover:scale-105"
          >
            {/* Shine/Mirror effect */}
            <div className="absolute inset-0 overflow-hidden rounded-2xl">
              <div className="absolute w-2/3 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent 
                              transform -skew-x-12 -translate-x-full group-hover:translate-x-full 
                              transition-transform duration-700 ease-in-out"></div>
            </div>

            {/* Icon + Title */}
            <div className="z-10 flex flex-col items-center">
              <div className="text-blue-300">{section.icon}</div>
              <h2 className="text-xl font-semibold">{section.name}</h2>
            </div>
          </Link>
        ))}
      </div>

      {/* Footer */}
      <footer className="mt-auto py-4 text-center text-gray-400 text-sm bg-black/40 backdrop-blur-md">
        © {new Date().getFullYear()} MessMate | Designed for Students
      </footer>
    </div>
  );
}
