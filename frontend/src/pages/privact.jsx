import React from "react";
import { motion } from "framer-motion";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white flex flex-col">
      {/* Page Header */}
      <motion.h1
        className="text-5xl font-extrabold text-center mt-12 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, type: "spring" }}
      >
        Privacy Policy
      </motion.h1>

      {/* Content Container */}
      <div className="max-w-4xl mx-auto px-6 pb-12 text-gray-300 space-y-6">
        <p>
          At MessMate, your privacy is very important to us. This Privacy Policy
          explains how we collect, use, and protect your personal information
          when you use our services.
        </p>

        <h2 className="text-2xl font-semibold text-white">Information Collection</h2>
        <p>
          We may collect information such as your name, email, contact number,
          and account details when you register or interact with our platform.
        </p>

        <h2 className="text-2xl font-semibold text-white">Use of Information</h2>
        <p>
          The information collected is used to provide and improve our services,
          process transactions, and communicate important updates to you.
        </p>

        <h2 className="text-2xl font-semibold text-white">Data Security</h2>
        <p>
          We implement appropriate security measures to protect your data from
          unauthorized access or disclosure.
        </p>

        <h2 className="text-2xl font-semibold text-white">Sharing of Information</h2>
        <p>
          We do not sell your personal information. Your data may be shared with
          authorized personnel or service providers strictly for operational purposes.
        </p>

        <h2 className="text-2xl font-semibold text-white">Changes to Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Any changes will
          be posted on this page with an updated date.
        </p>

        <p className="text-sm text-gray-500">
          Last updated: {new Date().toLocaleDateString()}
        </p>
      </div>

      {/* Footer */}
      <footer className="mt-auto py-6 text-center text-gray-400 text-sm bg-black/40 backdrop-blur-md">
        © {new Date().getFullYear()} MessMate | Privacy Policy
      </footer>
    </div>
  );
}
