import React, { useState, useContext } from "react";
import { motion } from "framer-motion";
import AuthLayout from "../components/AuthLayout";
import axios from "../axiosConfig";
import { AuthContext } from "../context/AuthContext";

export default function AuthFlip({ startFlipped = false }) {
  const { login } = useContext(AuthContext) || {};
  const [flipped, setFlipped] = useState(startFlipped);

  // Sign In form state
  const [loginData, setLoginData] = useState({ username: "", password: "" });

  // Sign Up form state
  const [signupData, setSignupData] = useState({
    name: "",
    username: "",
    password: "",
    confirmPassword: "",
    captcha: ""
  });

  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaError, setCaptchaError] = useState("");
  const [error, setError] = useState("");

  function generateCaptcha() {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }

  const inputClass =
    "pl-10 pr-4 py-2 rounded-full w-full bg-[#a097e4]/20 text-white " +
    "border border-[#e7e4fa]/40 focus:outline-none focus:ring-2 focus:ring-[#a855f7]";

  // Handle Sign In submit
  const handleSignInSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("/auth/login", {
        username: loginData.username,
        password: loginData.password,
      });
      login && login(res.data);
      alert("Login successful!");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid username or password");
    }
  };

  // Handle Sign Up submit
  const handleSignUpSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setCaptchaError("");

    if (signupData.password !== signupData.confirmPassword) {
      setCaptchaError("Passwords do not match");
      return;
    }

    if (signupData.captcha !== captcha) {
      setCaptchaError("Captcha is incorrect");
      return;
    }

    try {
      const res = await axios.post("/auth/register", {
        name: signupData.name,
        username: signupData.username,
        password: signupData.password,
      });
      login && login(res.data);
      alert("Sign Up successful!");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md" style={{ perspective: 1200 }}>
        <motion.div
          className="relative"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          style={{
            transformStyle: "preserve-3d",
            width: "100%",
            minHeight: "550px",
            position: "relative",
          }}
        >
          {/* Sign In Face */}
          <div
            className="absolute inset-0 flex flex-col bg-gradient-to-br from-[#7f41f7] via-[#8a4cff] to-[#5414b5] rounded-3xl shadow-xl p-10"
            style={{
              backfaceVisibility: "hidden",
              width: "100%",
              minHeight: "550px",
              color: "white",
            }}
          >
            <Tabs flipped={flipped} setFlipped={setFlipped} />
            <h2 className="font-bold text-2xl text-center mb-6">Sign In</h2>
            <form
              className="flex flex-col gap-6 w-full flex-1"
              autoComplete="off"
              onSubmit={handleSignInSubmit}
            >
              <div className="relative">
                <span className="absolute top-1/2 left-3 -translate-y-1/2">👤</span>
                <input
                  type="text"
                  required
                  placeholder="Username"
                  className={inputClass}
                  value={loginData.username}
                  onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                />
              </div>
              <div className="relative">
                <span className="absolute top-1/2 left-3 -translate-y-1/2">🔒</span>
                <input
                  type="password"
                  required
                  placeholder="Password"
                  className={inputClass}
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                />
              </div>
              {error && !flipped && (
                <div className="text-pink-300 text-sm text-center">{error}</div>
              )}
              <div className="flex-1" />
              <button
                type="submit"
                className="py-3 rounded-full w-full bg-gradient-to-tr from-[#7f41f7] via-[#a855f7] to-[#5414b5] text-white font-semibold shadow hover:scale-105 hover:shadow-xl transition"
              >
                Sign In →
              </button>
            </form>
          </div>

          {/* Sign Up Face */}
          <div
            className="absolute inset-0 flex flex-col bg-gradient-to-br from-[#7f41f7] via-[#8a4cff] to-[#5414b5] rounded-3xl shadow-xl p-10"
            style={{
              backfaceVisibility: "hidden",
              width: "100%",
              minHeight: "550px",
              color: "white",
              transform: "rotateY(180deg)",
            }}
          >
            <Tabs flipped={flipped} setFlipped={setFlipped} />
            <h2 className="font-bold text-2xl text-center mb-6">Sign Up</h2>
            <form
              className="flex flex-col gap-6 w-full flex-1"
              autoComplete="off"
              onSubmit={handleSignUpSubmit}
            >
              <div className="relative">
                <span className="absolute top-1/2 left-3 -translate-y-1/2">📝</span>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  className={inputClass}
                  value={signupData.name}
                  onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                />
              </div>
              <div className="relative">
                <span className="absolute top-1/2 left-3 -translate-y-1/2">👤</span>
                <input
                  type="text"
                  required
                  placeholder="Username"
                  className={inputClass}
                  value={signupData.username}
                  onChange={(e) => setSignupData({ ...signupData, username: e.target.value })}
                />
              </div>
              <div className="relative">
                <span className="absolute top-1/2 left-3 -translate-y-1/2">🔒</span>
                <input
                  type="password"
                  required
                  placeholder="Create Password"
                  className={inputClass}
                  value={signupData.password}
                  onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                />
              </div>
              <div className="relative">
                <span className="absolute top-1/2 left-3 -translate-y-1/2">🔒</span>
                <input
                  type="password"
                  required
                  placeholder="Re-type Password"
                  className={inputClass}
                  value={signupData.confirmPassword}
                  onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                />
              </div>
              {/* Captcha */}
              <div className="flex items-center gap-3">
                <span className="bg-white text-[#201053] px-4 py-2 rounded-lg font-mono font-bold">
                  {captcha}
                </span>
                <button
                  type="button"
                  className="text-sm underline"
                  onClick={() => setCaptcha(generateCaptcha())}
                >
                  Refresh
                </button>
              </div>
              <input
                type="text"
                required
                placeholder="Enter captcha"
                className={inputClass}
                value={signupData.captcha}
                onChange={(e) => setSignupData({ ...signupData, captcha: e.target.value })}
              />
              {captchaError && (
                <div className="text-pink-300 text-sm text-center">{captchaError}</div>
              )}
              {error && flipped && (
                <div className="text-pink-300 text-sm text-center">{error}</div>
              )}
              <div className="flex-1" />
              <button
                type="submit"
                className="py-3 rounded-full w-full bg-gradient-to-tr from-[#7f41f7] via-[#a855f7] to-[#5414b5] text-white font-semibold shadow hover:scale-105 hover:shadow-xl transition"
              >
                Sign Up →
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </AuthLayout>
  );
}

// Tabs component
function Tabs({ flipped, setFlipped }) {
  return (
    <div className="flex justify-center gap-3 mb-7">
      <button
        onClick={() => setFlipped(false)}
        className={`px-7 py-2 rounded-full font-semibold transition ${
          !flipped ? "bg-[#12023E] text-white shadow" : "bg-[#9f86fa]/70 text-white"
        }`}
      >
        Sign In
      </button>
      <button
        onClick={() => setFlipped(true)}
        className={`px-7 py-2 rounded-full font-semibold transition ${
          flipped ? "bg-[#12023E] text-white shadow" : "bg-[#9f86fa]/70 text-white"
        }`}
      >
        Sign Up
      </button>
    </div>
  );
}
