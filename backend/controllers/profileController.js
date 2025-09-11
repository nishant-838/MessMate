import User from "../models/User.js";

// GET /api/student/profile
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch profile", error });
  }
};

// PUT /api/student/profile
export const updateProfile = async (req, res) => {
  try {
    const { fullName, phoneNumber, image } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // update fields if provided
    user.fullName = fullName || user.fullName;
    user.phoneNumber = phoneNumber || user.phoneNumber;
    user.image = image || user.image;

    const updatedUser = await user.save();

    res.status(200).json({
      message: "Profile updated successfully",
      user: {
        fullName: updatedUser.fullName,
        email: updatedUser.email,
        studentId: updatedUser.studentId,
        phoneNumber: updatedUser.phoneNumber,
        balance: updatedUser.balance,
        mealsConsumed: updatedUser.mealsConsumed,
        skippedMeals: updatedUser.skippedMeals,
        image: updatedUser.image, // ✅ return image
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to update profile", error });
  }
};
