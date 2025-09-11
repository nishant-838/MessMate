import { useEffect, useState } from "react";
import api from "../../api.js";
import { FaUserCircle } from "react-icons/fa";
import { toast } from "react-hot-toast";

export default function StudentProfile() {
    const [profile, setProfile] = useState(null);
    const [fullName, setFullName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [image, setImage] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get("/profile")
            .then((res) => {
                setProfile(res.data);
                setFullName(res.data.fullName);
                setPhoneNumber(res.data.phoneNumber);
            })
            .catch(() => toast.error("Failed to load profile"))
            .finally(() => setLoading(false));
    }, []);

    const handleUpdate = async (e) => {
        e.preventDefault();

        let imageUrl = profile.image || "";

        // Upload image to Cloudinary if a new image is selected
        if (image) {
            const formData = new FormData();
            formData.append("file", image);
            formData.append("upload_preset", "imageUrl"); // ← your preset name

            try {
                const cloudRes = await fetch(
                    "https://api.cloudinary.com/v1_1/ddhq1b2da/image/upload", // ← your cloud name
                    {
                        method: "POST",
                        body: formData,
                    }
                );

                const data = await cloudRes.json();
                imageUrl = data.secure_url;
            } catch (error) {
                toast.error("Image upload failed");
                return;
            }
        }

        // Update profile with new data
        api.put("/profile", { fullName, phoneNumber, image: imageUrl })
            .then((res) => {
                setProfile(res.data.user);
                toast.success("Profile updated successfully!");
            })
            .catch(() => toast.error("Update failed"));
    };

    if (loading)
        return <p className="text-center text-white mt-10">Loading...</p>;

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white flex flex-col items-center p-8">
            <h1 className="text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400">
                My Profile
            </h1>

            {/* Avatar */}
            <div className="text-gray-400 text-9xl mb-6">
                {profile.image ? (
                    <img
                        src={profile.image}
                        alt="Profile"
                        className="rounded-full w-32 h-32 object-cover mx-auto"
                    />
                ) : (
                    <FaUserCircle />
                )}
            </div>

            {/* Profile Form */}
            <form
                onSubmit={handleUpdate}
                className="bg-white/10 p-8 rounded-xl shadow-lg w-full max-w-lg space-y-6"
            >
                <div>
                    <label className="block text-gray-300">Profile Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setImage(e.target.files[0])}
                        className="w-full mt-1 p-2 rounded bg-gray-800 text-white"
                    />
                </div>

                <div>
                    <label className="block text-gray-300">Full Name</label>
                    <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full mt-1 p-2 rounded bg-gray-800 text-white"
                    />
                </div>

                <div>
                    <label className="block text-gray-300">Phone Number</label>
                    <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="w-full mt-1 p-2 rounded bg-gray-800 text-white"
                    />
                </div>

                <div>
                    <label className="block text-gray-300">Email</label>
                    <input
                        type="email"
                        value={profile.email}
                        disabled
                        className="w-full mt-1 p-2 rounded bg-gray-700 text-gray-400 cursor-not-allowed"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-pink-500 hover:bg-pink-600 p-3 rounded-lg text-white font-semibold transition"
                >
                    Update Profile
                </button>
            </form>
        </div>
    );
}
