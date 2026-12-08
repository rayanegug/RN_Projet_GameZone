"use client";

import { useState } from "react";
import { useAuth } from "../AuthContext";

interface Props {
  onNavigate: (screen: "register" | "home") => void;
}

export default function LoginScreen({ onNavigate }: Props) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    setError("");
    if (!email.trim()) return setError("Please enter your email");
    if (!password.trim()) return setError("Please enter your password");

    setLoading(true);
    const result = await login(email.trim(), password);
    setLoading(false);

    if (!result.success) {
      setError(result.error || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex flex-col">
      {/* Top decorative area */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pt-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full -translate-y-32 translate-x-32 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-fuchsia-600/10 rounded-full translate-y-32 -translate-x-32 blur-3xl"></div>
        
        <div className="w-24 h-24 bg-gradient-to-br from-[#8B5CF6] to-[#D946EF] rounded-3xl flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(139,92,246,0.4)] relative z-10">
          <i className="fa-solid fa-gamepad text-4xl text-white"></i>
        </div>
        <h1 className="text-3xl font-black text-white mb-1 tracking-tight relative z-10">GAMEZONE</h1>
        <p className="text-purple-400/80 text-sm font-medium tracking-wide relative z-10 uppercase">Ultimate Gaming Hub</p>
      </div>

      {/* Login form */}
      <div className="bg-[#161622] rounded-t-[40px] px-8 py-10 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] border-t border-white/5">
        <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
        <p className="text-gray-500 text-sm mb-8">Login to your account</p>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs px-4 py-3 rounded-xl mb-6 flex items-center gap-2">
            <i className="fa-solid fa-circle-exclamation"></i>
            {error}
          </div>
        )}

        <div className="space-y-5">
          <div>
            <label className="text-xs font-semibold text-gray-400 mb-2 block uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <i className="fa-solid fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-sm"></i>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-11 pr-4 py-4 bg-[#1E1E2E] border border-white/5 rounded-2xl text-sm text-white focus:border-purple-500/50 outline-none transition-all"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-400 mb-2 block uppercase tracking-wider">Password</label>
            <div className="relative">
              <i className="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-sm"></i>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-11 pr-12 py-4 bg-[#1E1E2E] border border-white/5 rounded-2xl text-sm text-white focus:border-purple-500/50 outline-none transition-all"
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-purple-400"
              >
                <i className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"} text-sm`}></i>
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white font-bold py-4 rounded-2xl mt-8 shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] transition-all disabled:opacity-50 active:scale-[0.98] flex items-center justify-center gap-2"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            "SIGN IN"
          )}
        </button>

        <p className="text-center text-sm text-gray-500 mt-8">
          New to GameZone?{" "}
          <button
            onClick={() => onNavigate("register")}
            className="text-purple-400 font-bold hover:text-purple-300"
          >
            Create Account
          </button>
        </p>
      </div>
    </div>
  );
}
