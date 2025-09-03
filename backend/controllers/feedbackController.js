import Feedback from "../models/Feedback.js";

// Student submits feedback
export const submitFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.create({
      user: req.user._id,
      message: req.body.message,
    });
    res.status(201).json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all feedback (Caterer/Admin)
export const getFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .populate("user", "fullName email role")
      .sort({ createdAt: -1 });

    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};