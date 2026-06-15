"use client";

import { useState } from "react";
import Link from "next/link";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async () => {
    setLoading(true);
    setError("");

    const res = await fetch("http://localhost:5000/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (res.ok) {
    localStorage.setItem("token", data.token);
    window.location.href = "/dashboard";
    } else {
      setError(data.error || "Signup failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center p-4">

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
            <h1 className="text-white text-xl font-semibold">Create your deck</h1>
            <p className="text-white/40 text-sm">Free forever. No credit card needed.</p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          <div className="space-y-3">
            <div>
              <label className="text-white/50 text-xs mb-1.5 block uppercase tracking-wide">Username</label>
              <div className="flex items-center bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-3 focus-within:border-[#c8ff6e]/50 transition">
                <span className="text-white/25 text-sm mr-1"></span>
                <input
                  className="flex-1 bg-transparent text-white placeholder:text-white/20 text-sm focus:outline-none"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="text-white/50 text-xs mb-1.5 block uppercase tracking-wide">Email</label>
              <input
                className="w-full bg-white/[0.05] border border-white/[0.08] text-white placeholder:text-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#c8ff6e]/50 transition"
                placeholder="you@example.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="text-white/50 text-xs mb-1.5 block uppercase tracking-wide">Password</label>
              <input
                className="w-full bg-white/[0.05] border border-white/[0.08] text-white placeholder:text-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#c8ff6e]/50 transition"
                placeholder="Min. 8 characters"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            onClick={handleSignup}
            disabled={loading}
            className="w-full bg-[#c8ff6e] hover:bg-[#d6ff85] active:scale-[0.98] text-black font-semibold py-3 rounded-xl text-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Creating your deck..." : "Create account →"}
          </button>

          <p className="text-center text-white/30 text-sm">
            Already have an account?{" "}
            <Link href="/login" className="text-[#c8ff6e] hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}