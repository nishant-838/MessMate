import express from "express";
import { getMyTransactions, getAllTransactions,generatePaymentQR, confirmPayment } from "../controllers/transactionController.js";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Student can see their own transaction history
router.get("/my", protect, authorizeRoles("student"), getMyTransactions);

// Admin can see all transactions
router.get("/", protect, authorizeRoles("admin", "caterer"), getAllTransactions);

router.post("/generateQR", protect, authorizeRoles("student"), generatePaymentQR);
router.post("/confirmPayment", protect, authorizeRoles("admin", "caterer"), confirmPayment);

export default router;
