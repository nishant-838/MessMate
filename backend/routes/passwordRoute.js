// import express from "express";
// import {
//   sendOtp,
//   verifyOtp,
//   resetPassword,
// } from "../controllers/PasswordController.js";

// const router = express.Router();

// // Password reset routes
// router.post("/send-otp", sendOtp);
// router.post("/verify-otp", verifyOtp);
// router.post("/reset-password", resetPassword);

// export default router;

import express from "express";
import { changePassword } from "../controllers/PasswordController.js";
import { protect,authorizeRoles } from "../middlewares/authMiddleware.js"; // Your auth middleware

const router = express.Router();

// Manual password change route
router.post("/change", protect,authorizeRoles("student"), changePassword);

export default router;
