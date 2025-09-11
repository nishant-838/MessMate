import Transaction from "../models/Transaction.js";
import QRCode from "qrcode";
import User from "../models/User.js";

// @desc Get my transactions (student)
// @route GET /api/transactions/my
// @access Private (Student)
export const getMyTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get all transactions (admin)
// @route GET /api/transactions
// @access Private (Admin)
export const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate("user", "name email") // show who made the transaction
      .sort({ createdAt: -1 });

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// // Generate QR for payment
// export const generatePaymentQR = async (req, res) => {
//   try {
//     const { amount } = req.body;

//     const payload = {
//       userId: req.user._id,
//       amount,
//       timestamp: Date.now(),
//     };

//     const qrCode = await QRCode.toDataURL(JSON.stringify(payload));

//     res.json({ qrCode, payload });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // Verify payment (after scan & confirmation)
// export const confirmPayment = async (req, res) => {
//   try {
//     const { userId, amount } = req.body;

//     const user = await User.findById(userId);
//     if (!user) return res.status(404).json({ message: "User not found" });

//     // Update balance
//     user.messBalance += amount;
//     await user.save();

//     // Log transaction
//     await Transaction.create({
//       user: userId,
//       amount,
//       type: "credit",
//       description: `Wallet top-up via QR`,
//     });

//     res.json({ message: "Payment successful ✅", newBalance: user.messBalance });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };