"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setLoading(true);
    setError("");

    const res = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (res.ok && data.token) {
  localStorage.setItem("token", data.token);
  window.location.href = "/dashboard";
} else {
  setError(data.message || "Invalid email or password.");
}
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center p-4">

      {/* Subtle grid bg */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: "40px 40px"
        }}
      />

      <div className="relative w-full max-w-sm">

        {/* Logo */}
        <div className="flex items-center gap-2 justify-center mb-10">
          <div className="w-8 h-8 rounded-lg bg-[#c8ff6e] flex items-center justify-center">
            <span className="text-xs font-bold text-black">B</span>
          </div>
          <span className="font-semibold text-white text-base">BioDeck</span>
        </div>

        {/* Card */}
        <div className="bg-[#161616] border border-white/[0.08] rounded-2xl p-8 space-y-5">

          <div className="space-y-1">
            <h1 className="text-white text-xl font-semibold">Welcome back</h1>
            <p className="text-white/40 text-sm">Sign in to your account</p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          <div className="space-y-3">
            <div>
              <label className="text-white/50 text-xs mb-1.5 block uppercase tracking-wide">Email</label>
              <input
                className="w-full bg-white/[0.05] border border-white/[0.08] text-white placeholder:text-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#c8ff6e]/50 focus:bg-white/[0.07] transition"
                placeholder="you@example.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              />
            </div>

            <div>
              <label className="text-white/50 text-xs mb-1.5 block uppercase tracking-wide">Password</label>
              <input
                className="w-full bg-white/[0.05] border border-white/[0.08] text-white placeholder:text-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#c8ff6e]/50 focus:bg-white/[0.07] transition"
                placeholder="••••••••"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              />
            </div>
          </div>

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-[#c8ff6e] hover:bg-[#d6ff85] active:scale-[0.98] text-black font-semibold py-3 rounded-xl text-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <p className="text-center text-white/30 text-sm">
            Don't have an account?{" "}
            <Link href="/signup" className="text-[#c8ff6e] hover:underline">Sign up free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}