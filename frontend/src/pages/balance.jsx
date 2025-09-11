import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../../api"; // your Axios instance
import { FaWallet } from "react-icons/fa";

export default function BalanceCheck() {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch user balance
  const fetchBalance = async () => {
    try {
      const res = await api.get("/profile"); // Assuming /profile returns user info
      setBalance(res.data.messBalance || 0);
    } catch (err) {
      console.error("Failed to fetch balance:", err);
    }
  };

  // Fetch transactions
  const fetchTransactions = async () => {
    try {
      const res = await api.get("/transactions/my");
      setTransactions(res.data);
    } catch (err) {
      console.error("Failed to fetch transactions:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBalance();
    fetchTransactions();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white flex flex-col">
      {/* Page Header */}
      <motion.h1
        className="text-5xl font-extrabold text-center mt-12 mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, type: "spring" }}
      >
        Wallet Balance
      </motion.h1>

      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-10">
        {/* Balance Card */}
        <motion.div
          className="relative group bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-md border border-white/20 flex items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <FaWallet className="text-6xl text-yellow-400" />
          <div className="flex flex-col items-center">
            <span className="text-gray-300">Current Balance</span>
            <span className="text-4xl font-bold text-white">₹{balance}</span>
          </div>

          {/* Soft Glow */}
          <div
            className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full opacity-10"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.08), transparent 40%)",
            }}
          />
        </motion.div>

        {/* Transactions Table */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 shadow-md overflow-x-auto">
          <h2 className="text-2xl font-semibold mb-4">Transaction History</h2>
          {loading ? (
            <p className="text-gray-300">Loading transactions...</p>
          ) : transactions.length === 0 ? (
            <p className="text-gray-300">No transactions yet.</p>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-gray-400 border-b border-white/20">
                  <th className="py-2 px-4">Date</th>
                  <th className="py-2 px-4">Description</th>
                  <th className="py-2 px-4">Type</th>
                  <th className="py-2 px-4">Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr key={t._id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                    <td className="py-2 px-4">{new Date(t.createdAt).toLocaleDateString()}</td>
                    <td className="py-2 px-4">{t.description}</td>
                    <td className="py-2 px-4 capitalize">{t.type}</td>
                    <td className={`py-2 px-4 font-semibold ${t.type === "credit" ? "text-green-400" : "text-red-400"}`}>
                      {t.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-auto py-4 text-center text-gray-400 text-sm bg-black/40 backdrop-blur-md">
        © {new Date().getFullYear()} MessMate | Balance Check
      </footer>
    </div>
  );
}
