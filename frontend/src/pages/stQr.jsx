import { useState } from "react";
import { QrReader } from "react-qr-reader";
import api from "../../api.js";
import { motion } from "framer-motion";

export default function StudentScanPage() {
  const [scanResult, setScanResult] = useState(null);
  const [claimResponse, setClaimResponse] = useState(null);

  // Handle scanned QR
  const handleScan = async (result) => {
  if (result?.text) {
    try {
      const payload = JSON.parse(result.text); // QR contains { mealId, timestamp }
      setScanResult(payload);

      // Send both mealId and timestamp to backend
      const res = await api.post("/meals/claimMeal", {
        mealId: payload.mealId,
        timestamp: payload.timestamp,
      });

      setClaimResponse(res.data);
    } catch (err) {
      console.error("Error claiming meal:", err);
      setClaimResponse({ message: "Invalid or expired QR ❌" });
    }
  }
};


  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-indigo-900 text-white p-10 flex flex-col items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="text-3xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-red-400 to-pink-500">
        Student Meal Scanner
      </h1>

      {/* QR Scanner */}
      <div className="w-72 h-72 bg-black rounded-xl overflow-hidden border border-white/20 shadow-lg mb-6">
        <QrReader
          constraints={{ facingMode: "environment" }}
          onResult={(result, error) => {
            if (result) handleScan(result);
            if (error) console.warn(error);
          }}
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Scan Result */}
      {scanResult && (
        <div className="p-4 bg-white/10 rounded-xl border border-white/20 shadow-md w-full max-w-md text-center">
          <h2 className="text-lg font-bold mb-2">Scanned Meal</h2>
          <p className="break-all">{scanResult.mealId}</p>
          <p className="text-gray-400">{scanResult.date}</p>
        </div>
      )}

      {/* Claim Response */}
      {claimResponse && (
        <div
          className={`mt-6 p-4 rounded-xl border w-full max-w-md text-center ${
            claimResponse.message.includes("✅")
              ? "bg-green-600/20 border-green-400/30"
              : "bg-red-600/20 border-red-400/30"
          }`}
        >
          <p className="font-bold">{claimResponse.message}</p>
          {claimResponse.student && (
            <p className="text-gray-300 mt-1">
              {claimResponse.student} | Balance: {claimResponse.balance}
            </p>
          )}
        </div>
      )}
    </motion.div>
  );
}
