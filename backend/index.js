import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";

// Routes
import authRoutes from "./routes/authRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import mealRoutes from "./routes/mealRoutes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";
import skipMealRoutes from "./routes/skipMealRoutes.js";
import ratingRoutes from "./routes/ratingRoutes.js";
import announcementRoutes from "./routes/AnnouncementRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js"; 
import passwordRoute from "./routes/passwordRoute.js";

dotenv.config();
const app = express();

// ---------- Middlewares ----------
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend URL
    credentials: true, // allow cookies
  })
);
app.use(cookieParser());

// ---------- DB Connection ----------
console.log("MONGO_URI from .env:", process.env.MONGO_URI);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(" MongoDB connected");
  } catch (error) {
    console.error(" MongoDB connection error:", error.message);
    process.exit(1);
  }
};

// ---------- API Routes ----------
app.use("/api/auth", authRoutes);
app.use("/api/profile",profileRoutes);
app.use("/api/meals", mealRoutes);             // includes QR for meals
app.use("/api/feedbacks", feedbackRoutes);
app.use("/api/skipmeals", skipMealRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/announcements",announcementRoutes);
app.use("/api/transactions", transactionRoutes); // includes QR for payments
app.use("/api/password", passwordRoute);
// ---------- Server ----------
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
});
