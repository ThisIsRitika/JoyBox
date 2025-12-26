import React, { useState } from "react";

const ProfilePopup = ({ onClose }) => {
  const [tab, setTab] = useState("register");

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="relative bg-[#0d0b14] w-96 p-6 rounded-2xl shadow-[0_0_25px_rgba(139,92,246,0.3)] border border-purple-700/40 text-center text-purple-200">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-purple-400 hover:text-purple-300 transition-colors text-xl"
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-2xl font-semibold mb-6 text-purple-300">
          {tab === "register" ? "Create Account" : "Welcome Back"}
        </h2>

        {/* Tabs */}
        <div className="flex justify-center mb-6">
          <button
            className={`px-4 py-2 rounded-l-lg ${
              tab === "register"
                ? "bg-purple-600 text-white"
                : "bg-[#1a1326] text-purple-300 hover:bg-purple-700/50"
            } transition-colors`}
            onClick={() => setTab("register")}
          >
            Register
          </button>
          <button
            className={`px-4 py-2 rounded-r-lg ${
              tab === "login"
                ? "bg-purple-600 text-white"
                : "bg-[#1a1326] text-purple-300 hover:bg-purple-700/50"
            } transition-colors`}
            onClick={() => setTab("login")}
          >
            Login
          </button>
        </div>

        {/* Form */}
        {tab === "register" ? (
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Username"
              className="w-full p-2 rounded-lg bg-[#1a1326] border border-purple-800 text-purple-200 focus:outline-none focus:border-purple-500 placeholder-purple-500/50"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-2 rounded-lg bg-[#1a1326] border border-purple-800 text-purple-200 focus:outline-none focus:border-purple-500 placeholder-purple-500/50"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-2 rounded-lg bg-[#1a1326] border border-purple-800 text-purple-200 focus:outline-none focus:border-purple-500 placeholder-purple-500/50"
            />
            <button className="w-full py-2 bg-purple-600 hover:bg-purple-700 transition-colors rounded-lg font-semibold">
              Register
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full p-2 rounded-lg bg-[#1a1326] border border-purple-800 text-purple-200 focus:outline-none focus:border-purple-500 placeholder-purple-500/50"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-2 rounded-lg bg-[#1a1326] border border-purple-800 text-purple-200 focus:outline-none focus:border-purple-500 placeholder-purple-500/50"
            />
            <button className="w-full py-2 bg-purple-600 hover:bg-purple-700 transition-colors rounded-lg font-semibold">
              Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePopup;
