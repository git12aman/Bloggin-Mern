import React, { useState, useContext } from "react";
import { motion } from "framer-motion";
import { AuthContext } from "../context/AuthContext";
import axios from "../axiosConfig";
import AuthLayout from "../components/AuthLayout";

export default function Register() {
  const { login } = useContext(AuthContext) || {};
  const [form, setForm] = useState({
    email: "",
    username: "",
    password: "",
    imageUrl: "",
  });
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState("SignUp");

  // Image preview
  const handleImageChange = (e) => {
    setForm({ ...form, imageUrl: e.target.value });
    setPreview(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/auth/register", form);
      login && login(res.data);
    } catch {
      setError("Registration failed.");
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
        {/* Only show register form */}
        <form className="w-full flex flex-col gap-6" onSubmit={handleSubmit} autoComplete="off">
          <h2 className="font-bold text-2xl text-white text-center mb-2">Sign Up</h2>
          {/* Email */}
          <div className="relative">
            <span className="absolute top-1/2 left-3 -translate-y-1/2 text-[#d1b3ff]">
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
          {/* Username */}
          <div className="relative">
            <span className="absolute top-1/2 left-3 -translate-y-1/2 text-[#d1b3ff]">
              <img src="https://static.thenounproject.com/png/1185105-200.png" alt="User" width={22} height={22} />
            </span>
            <input
              type="text"
              required
              className="pl-10 pr-4 py-2 rounded-full w-full bg-[#a097e4]/20 text-white border border-[#e7e4fa]/40 focus:outline-none focus:ring-2 focus:ring-[#a855f7]"
              placeholder="Username"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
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
          {/* Profile image */}
          <div className="relative">
            <span className="absolute top-1/2 left-3 -translate-y-1/2 text-[#d1b3ff]">
              <img src="https://static.thenounproject.com/png/2124157-200.png" alt="Image" width={22} height={22} />
            </span>
            <input
              type="url"
              className="pl-10 pr-4 py-2 rounded-full w-full bg-[#a097e4]/20 text-white border border-[#e7e4fa]/40 focus:outline-none focus:ring-2 focus:ring-[#a855f7]"
              placeholder="Profile image URL (optional)"
              value={form.imageUrl}
              onChange={handleImageChange}
            />
          </div>
          {preview && (
            <div className="mt-2 flex items-center gap-2">
              <img src={preview} alt="Preview" className="w-12 h-12 rounded-full border-2 border-[#a855f7] object-cover" />
              <span className="text-xs text-white/70">Preview</span>
            </div>
          )}
          {/* Error */}
          {error && <div className="text-pink-300 text-sm mt-1 text-center">{error}</div>}

          {/* Remember */}
          <label className="flex gap-2 items-center cursor-pointer text-xs text-white/70">
            <input type="checkbox" className="accent-[#a855f7] scale-90" /> Remember me
          </label>
          {/* Sign up button */}
          <button
            type="submit"
            className="mt-2 py-3 rounded-full w-full bg-gradient-to-tr from-[#7f41f7] via-[#a855f7] to-[#5414b5] text-white font-semibold tracking-wide shadow hover:scale-105 hover:shadow-xl transition"
          >
            Sign Up →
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
          Already have an account?{" "}
          <a href="/login" className="text-[#dbb8ff] font-semibold hover:underline transition">
            Sign In
          </a>
        </div>
      </motion.div>
    </AuthLayout>
  );
}
