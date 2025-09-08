import { useEffect, useState } from "react";
import api from "../../api.js";
import { motion } from "framer-motion";

export default function Feedback() {
    const [feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeedbacks = async () => {
            try {
                const res = await api.get("/feedbacks/");
                // console.log(res.data);
                setFeedbacks(res.data); // assuming backend returns array of feedbacks
            } catch (err) {
                console.error("Error fetching feedbacks:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchFeedbacks();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen text-white">
                <p className="animate-pulse text-lg">Loading feedbacks...</p>
            </div>
        );
    }

    return (
        <motion.div
            className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <h1 className="text-4xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400">
                Student Feedbacks
            </h1>

            {feedbacks.length === 0 ? (
                <p className="text-gray-400 text-lg">No feedbacks available yet.</p>
            ) : (
                <div className="space-y-4">
                    {feedbacks.map((fb, index) => (
                        <div
                            key={index}
                            className="p-6 bg-white/10 rounded-xl border border-white/20 shadow-md"
                        >
                            {/* <p className="font-semibold text-lg">{fb.studentName}</p> */}
                            <p className="text-gray-300">{fb.message}</p>
                            <p className="text-sm text-gray-500 mt-2">
                                {new Date(fb.createdAt).toLocaleString()}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </motion.div>
    );
}
