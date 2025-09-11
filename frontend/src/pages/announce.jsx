import { useEffect, useState } from "react";
import api from "../../api.js";
import { motion } from "framer-motion";
import { FaBullhorn } from "react-icons/fa";

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const { data } = await api.get("/announcements");
        setAnnouncements(data);
      } catch (error) {
        console.error("Failed to load announcements", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white flex flex-col">
      <h1 className="text-4xl font-extrabold text-center mt-12 mb-8 bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300 bg-clip-text text-transparent">
        📢 Announcements
      </h1>

      <div className="max-w-5xl mx-auto px-6 grid gap-6 sm:grid-cols-1 md:grid-cols-2">
        {loading ? (
          <p className="text-center text-gray-300">Loading announcements...</p>
        ) : announcements.length === 0 ? (
          <p className="text-center text-gray-300">No announcements available.</p>
        ) : (
          announcements.map((announcement) => (
            <motion.div
              key={announcement._id}
              className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-lg border border-white/20 flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center space-x-3 mb-4">
                <FaBullhorn className="text-3xl text-green-300" />
                <h2 className="text-xl font-semibold">{announcement.title}</h2>
              </div>
              <p className="text-gray-300 mb-4">{announcement.description}</p>
              <p className="text-sm text-gray-500">
                📅 {new Date(announcement.date).toLocaleDateString()}
              </p>
            </motion.div>
          ))
        )}
      </div>

      <footer className="mt-auto py-4 text-center text-gray-400 text-sm bg-black/40 backdrop-blur-md">
        © {new Date().getFullYear()} MessMate | Stay Updated
      </footer>
    </div>
  );
}
