import { useEffect, useState } from "react";
import api from "../../api.js";
import { motion } from "framer-motion";
import { FaBullhorn, FaTrash, FaEdit } from "react-icons/fa";

export default function AdminAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  useEffect(() => {
    fetchAnnouncements();
  }, []);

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

  const handleCreate = async () => {
    try {
      await api.post("/announcements", { title: newTitle, description: newDescription });
      setNewTitle("");
      setNewDescription("");
      fetchAnnouncements();
    } catch (error) {
      console.error("Failed to create announcement", error);
    }
  };

  const handleUpdate = async (id) => {
    try {
      await api.put(`/announcements/${id}`, { title: editTitle, description: editDescription });
      setEditId(null);
      fetchAnnouncements();
    } catch (error) {
      console.error("Failed to update announcement", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/announcements/${id}`);
      fetchAnnouncements();
    } catch (error) {
      console.error("Failed to delete announcement", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white flex flex-col">
      <h1 className="text-4xl font-extrabold text-center mt-12 mb-8 bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300 bg-clip-text text-transparent">
         Manage Announcements
      </h1>

      {/* Create New Announcement */}
      <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-md mb-8">
        <h2 className="text-2xl font-semibold mb-4">Add New Announcement</h2>
        <input
          type="text"
          placeholder="Title"
          className="w-full p-2 mb-3 rounded bg-gray-800 text-white"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <textarea
          placeholder="Description"
          className="w-full p-2 mb-3 rounded bg-gray-800 text-white"
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
        />
        <button
          onClick={handleCreate}
          className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
        >
          Create Announcement
        </button>
      </div>

      {/* Announcement List */}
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
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <FaBullhorn className="text-3xl text-green-300" />
                  <h2 className="text-xl font-semibold">{announcement.title}</h2>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      setEditId(announcement._id);
                      setEditTitle(announcement.title);
                      setEditDescription(announcement.description);
                    }}
                    className="text-blue-400 hover:text-blue-600"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(announcement._id)}
                    className="text-red-400 hover:text-red-600"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>

              {editId === announcement._id ? (
                <div>
                  <input
                    type="text"
                    value={editTitle}
                    className="w-full p-2 mb-3 rounded bg-gray-800 text-white"
                    onChange={(e) => setEditTitle(e.target.value)}
                  />
                  <textarea
                    value={editDescription}
                    className="w-full p-2 mb-3 rounded bg-gray-800 text-white"
                    onChange={(e) => setEditDescription(e.target.value)}
                  />
                  <button
                    onClick={() => handleUpdate(announcement._id)}
                    className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded"
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={() => setEditId(null)}
                    className="ml-2 bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <p className="text-gray-300 mb-4">{announcement.description}</p>
                  <p className="text-sm text-gray-500">
                    📅 {new Date(announcement.date).toLocaleDateString()}
                  </p>
                </>
              )}
            </motion.div>
          ))
        )}
      </div>

      <footer className="mt-auto py-4 text-center text-gray-400 text-sm bg-black/40 backdrop-blur-md">
        © {new Date().getFullYear()} MessMate | Admin Panel
      </footer>
    </div>
  );
}
