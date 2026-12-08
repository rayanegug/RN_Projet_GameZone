"use client";

import { useState } from "react";
import { useAuth } from "../AuthContext";

interface Props {
  onNavigate: (screen: "login" | "home") => void;
}

export default function RegisterScreen({ onNavigate }: Props) {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async () => {
    setError("");
    if (!name.trim()) return setError("Please enter your name");
    if (!email.trim()) return setError("Please enter your email");
    if (!/\S+@\S+\.\S+/.test(email)) return setError("Please enter a valid email");
    if (password.length < 6) return setError("Password must be at least 6 characters");
    if (password !== confirmPassword) return setError("Passwords do not match");

    setLoading(true);
    const result = await register({
      name: name.trim(),
      email: email.trim(),
      password,
      phone: phone.trim() || undefined,
    });
    setLoading(false);

    if (!result.success) {
      setError(result.error || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex flex-col">
      {/* Top decorative area */}
      <div className="flex flex-col items-center justify-center px-6 pt-10 pb-6 relative overflow-hidden">
        {/* Glow blobs */}
        <div className="absolute top-0 right-0 w-56 h-56 bg-purple-600/10 rounded-full -translate-y-24 translate-x-24 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-fuchsia-600/10 rounded-full translate-y-24 -translate-x-24 blur-3xl pointer-events-none"></div>

        <div className="w-20 h-20 bg-gradient-to-br from-[#8B5CF6] to-[#D946EF] rounded-3xl flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(139,92,246,0.4)] relative z-10">
          <i className="fa-solid fa-gamepad text-3xl text-white"></i>
        </div>
        <h1 className="text-2xl font-black text-white tracking-tight relative z-10">GAMEZONE</h1>
        <p className="text-purple-400/80 text-xs font-semibold tracking-widest uppercase mt-1 relative z-10">
          Create Your Account
        </p>
      </div>

      {/* Form card */}
      <div className="flex-1 bg-[#161622] rounded-t-[40px] px-8 py-8 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] border-t border-white/5 overflow-y-auto">
        <h2 className="text-2xl font-bold text-white mb-1">Join GameZone</h2>
        <p className="text-gray-500 text-sm mb-7">Fill in your details to get started</p>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs px-4 py-3 rounded-xl mb-6 flex items-center gap-2">
            <i className="fa-solid fa-circle-exclamation text-sm"></i>
            <span>{error}</span>
          </div>
        )}

        <div className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="text-xs font-semibold text-gray-400 mb-2 block uppercase tracking-wider">
              Full Name
            </label>
            <div className="relative">
              <i className="fa-solid fa-user absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-sm"></i>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full pl-11 pr-4 py-4 bg-[#1E1E2E] border border-white/5 rounded-2xl text-sm text-white placeholder-gray-600 focus:border-purple-500/50 outline-none transition-all"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-xs font-semibold text-gray-400 mb-2 block uppercase tracking-wider">
              Email Address
            </label>
            <div className="relative">
              <i className="fa-solid fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-sm"></i>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-11 pr-4 py-4 bg-[#1E1E2E] border border-white/5 rounded-2xl text-sm text-white placeholder-gray-600 focus:border-purple-500/50 outline-none transition-all"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="text-xs font-semibold text-gray-400 mb-2 block uppercase tracking-wider">
              Phone <span className="normal-case text-gray-600 tracking-normal">(optional)</span>
            </label>
            <div className="relative">
              <i className="fa-solid fa-phone absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-sm"></i>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 234 567 890"
                className="w-full pl-11 pr-4 py-4 bg-[#1E1E2E] border border-white/5 rounded-2xl text-sm text-white placeholder-gray-600 focus:border-purple-500/50 outline-none transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-xs font-semibold text-gray-400 mb-2 block uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <i className="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-sm"></i>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 6 characters"
                className="w-full pl-11 pr-12 py-4 bg-[#1E1E2E] border border-white/5 rounded-2xl text-sm text-white placeholder-gray-600 focus:border-purple-500/50 outline-none transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-purple-400 transition-colors"
              >
                <i className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"} text-sm`}></i>
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-xs font-semibold text-gray-400 mb-2 block uppercase tracking-wider">
              Confirm Password
            </label>
            <div className="relative">
              <i className="fa-solid fa-shield-halved absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-sm"></i>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat your password"
                className="w-full pl-11 pr-4 py-4 bg-[#1E1E2E] border border-white/5 rounded-2xl text-sm text-white placeholder-gray-600 focus:border-purple-500/50 outline-none transition-all"
                onKeyDown={(e) => e.key === "Enter" && handleRegister()}
              />
              {confirmPassword.length > 0 && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  {confirmPassword === password ? (
                    <i className="fa-solid fa-circle-check text-green-500 text-sm"></i>
                  ) : (
                    <i className="fa-solid fa-circle-xmark text-red-500 text-sm"></i>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white font-bold py-4 rounded-2xl mt-8 shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all disabled:opacity-50 active:scale-[0.98] flex items-center justify-center gap-2"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <>
              <i className="fa-solid fa-rocket text-sm"></i>
              CREATE ACCOUNT
            </>
          )}
        </button>

        <p className="text-center text-sm text-gray-500 mt-6 pb-4">
          Already have an account?{" "}
          <button
            onClick={() => onNavigate("login")}
            className="text-purple-400 font-bold hover:text-purple-300 transition-colors"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
}
