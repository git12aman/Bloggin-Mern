import React, { useState, useContext } from "react";
import { motion } from "framer-motion";
import { AuthContext } from "../context/AuthContext";
import axios from "../axiosConfig";
import AuthLayout from "../components/AuthLayout";

export default function Login() {
  const { login } = useContext(AuthContext) || {};
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  // Tab toggle (Sign In | Sign Up)
  const [tab, setTab] = useState("SignIn");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/auth/login", form);
      login && login(res.data);
    } catch {
      setError("Invalid credentials.");
    }
  };

  return (
    <AuthLayout>
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md bg-gradient-to-br from-[#7f41f7] via-[#8a4cff] to-[#5414b5] rounded-2xl shadow-2xl p-10 relative flex flex-col items-center"
        style={{ boxShadow: "0 8px 40px 0 rgba(111,56,222, 0.20)" }}
      >
        {/* Tab buttons */}
        <div className="flex justify-center gap-3 mb-7">
          <button
            onClick={() => setTab("SignIn")}
            className={`px-7 py-2 rounded-full font-semibold transition ${
              tab==="SignIn"
                ? "bg-[#12023E] text-white shadow"
                : "bg-[#9f86fa]/70 text-white"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setTab("SignUp")}
            className={`px-7 py-2 rounded-full font-semibold transition ${
              tab==="SignUp"
                ? "bg-[#12023E] text-white shadow"
                : "bg-[#9f86fa]/70 text-white"
            }`}
          >
            Sign Up
          </button>
        </div>
        {/* Only show Login form, not register here */}
        <form className="w-full flex flex-col gap-6" onSubmit={handleSubmit} autoComplete="off">
          <h2 className="font-bold text-2xl text-white text-center mb-2">Sign In</h2>
          {/* Email */}
          <div className="relative">
            <span className="absolute top-1/2 left-3 -translate-y-1/2 text-[#d1b3ff]">
              {/* Online Icon */}
              <img src="https://static.thenounproject.com/png/3864841-200.png" alt="Mail" width={22} height={22} />
            </span>
            <input
              type="email"
              required
              className="pl-10 pr-4 py-2 rounded-full w-full bg-[#a097e4]/20 text-white border border-[#e7e4fa]/40 focus:outline-none focus:ring-2 focus:ring-[#a855f7]"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          {/* Password */}
          <div className="relative">
            <span className="absolute top-1/2 left-3 -translate-y-1/2 text-[#d1b3ff]">
              <img src="https://static.thenounproject.com/png/1209039-200.png" alt="Lock" width={22} height={22} />
            </span>
            <input
              type="password"
              required
              className="pl-10 pr-4 py-2 rounded-full w-full bg-[#a097e4]/20 text-white border border-[#e7e4fa]/40 focus:outline-none focus:ring-2 focus:ring-[#a855f7]"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
          {/* Error */}
          {error && <div className="text-pink-300 text-sm mt-1 text-center">{error}</div>}

          {/* Remember & forgot */}
          <div className="flex items-center justify-between text-xs text-white/70 mt-2">
            <label className="flex gap-2 items-center cursor-pointer">
              <input type="checkbox" className="accent-[#a855f7] scale-90" /> Remember me
            </label>
            <span className="cursor-pointer hover:underline opacity-80">Forgot password?</span>
          </div>

          {/* Sign in button */}
          <button
            type="submit"
            className="mt-2 py-3 rounded-full w-full bg-gradient-to-tr from-[#7f41f7] via-[#a855f7] to-[#5414b5] text-white font-semibold tracking-wide shadow hover:scale-105 hover:shadow-xl transition"
          >
            Sign In →
          </button>
        </form>
        <div className="mt-6 flex justify-center gap-5 w-full">
          {/* Social icons online */}
          <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" alt="Google" width={25} />
          </a>
          <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg" alt="Facebook" width={25} />
          </a>
          <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/twitter/twitter-original.svg" alt="Twitter" width={25} />
          </a>
          <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="Github" width={25} />
          </a>
        </div>
        <div className="mt-7 text-xs text-white text-center">
          Don't have an account?{" "}
          <a href="/register" className="text-[#dbb8ff] font-semibold hover:underline transition">
            Create
          </a>
        </div>
      </motion.div>
    </AuthLayout>
  );
}
