export default async function PublicProfile({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;

  const res = await fetch(
    `http://localhost:5000/api/user/${name}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center">
        <h1 className="text-2xl font-semibold text-white">
          User not found
        </h1>
      </div>
    );
  }

  const user = await res.json();

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center px-4">

      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative w-full max-w-md bg-[#161616] border border-white/10 rounded-3xl p-8 shadow-2xl">

        {/* Avatar */}
        <div className="flex justify-center mb-5">
          <div className="w-20 h-20 rounded-full bg-[#c8ff6e] flex items-center justify-center text-black text-3xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
        </div>

        {/* User Name */}
        <h1 className="text-3xl font-bold text-center text-white">
          {user.name}
        </h1>

        {/* Subtitle */}
        <p className="text-center text-white/40 mt-2 mb-8">
          
        </p>

        {/* Links */}
        <div className="space-y-4">
          {user.links?.length > 0 ? (
            user.links.map((link: any, i: number) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-[#1d1d1d] border border-white/10 rounded-2xl p-4 hover:border-[#c8ff6e] hover:bg-[#222] transition"
              >
                <h2 className="text-lg font-semibold text-[#c8ff6e]">
                  {link.title}
                </h2>

                <p className="text-sm text-white/50 break-all mt-2">
                  {link.url}
                </p>
              </a>
            ))
          ) : (
            <p className="text-center text-white/40">
              No links added yet.
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="mt-10 border-t border-white/10 pt-4">
          <p className="text-center text-white/20 text-xs">
            Created with <span className="text-[#c8ff6e] font-semibold">BioDeck</span> 🚀
          </p>
        </div>

      </div>
    </div>
  );
}