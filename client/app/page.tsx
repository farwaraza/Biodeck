import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white flex items-center justify-center px-6">

      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-6xl w-full grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <div>

          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-[#c8ff6e] flex items-center justify-center">
              <span className="text-black font-bold text-sm">B</span>
            </div>
            <span className="font-semibold text-lg">BioDeck</span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Everything you are.
            <br />
            <span className="text-[#c8ff6e]">One simple link.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-white/50 mt-6 text-lg max-w-md">
            Create your personal page and share your social links, portfolio,
            and projects with a single beautiful URL.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-10">

            <Link
              href="/signup"
              className="bg-[#c8ff6e] text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
            >
              Get Started
            </Link>

            <Link
              href="/login"
              className="border border-white/20 px-6 py-3 rounded-xl hover:bg-white/5 transition"
            >
              Sign In
            </Link>

          </div>

        </div>

        {/* RIGHT SIDE — MOCK PREVIEW */}
        <div className="flex justify-center">

          <div className="w-[340px] bg-[#181818] border border-white/10 rounded-3xl p-8 shadow-2xl">

            {/* Avatar */}
            <div className="w-20 h-20 rounded-full bg-[#c8ff6e] mx-auto flex items-center justify-center text-black text-3xl font-bold">
              Y
            </div>

            {/* Name */}
            <h2 className="text-center text-2xl font-bold mt-5">
              yourname
            </h2>

            <p className="text-center text-white/40 mb-8">
              Your digital identity
            </p>

            {/* Links */}
            <div className="space-y-3">

              {["Portfolio", "GitHub", "LinkedIn", "Resume"].map((item) => (
                <div
                  key={item}
                  className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:border-[#c8ff6e] transition"
                >
                  {item}
                </div>
              ))}

            </div>

          </div>

        </div>

      </div>
    </main>
  );
}