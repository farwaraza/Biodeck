"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🔐 Fetch user
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    fetch("http://localhost:5000/api/profile", {
      headers: {
        Authorization: token,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data?.name) {
          setUser(data);
        } else {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }
      })
      .catch(() => {
        setError("Failed to load profile");
      })
      .finally(() => setLoading(false));
  }, []);

  // ➕ Add link
  const addLink = async () => {
    const token = localStorage.getItem("token");

    if (!title || !url) {
      alert("Please fill all fields");
      return;
    }

    const res = await fetch("http://localhost:5000/api/add-link", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token || "",
      },
      body: JSON.stringify({ title, url }),
    });

    const data = await res.json();

    if (res.ok) {
      setUser(data);
      setTitle("");
      setUrl("");
    } else {
      alert("Failed to add link");
    }
  };

  // ⏳ Loading UI
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f0f0f] text-white">
        Loading dashboard...
      </div>
    );
  }

  //  Error UI
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-400 bg-[#0f0f0f]">
        {error}
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white p-6">

      {/* HEADER */}
      <div className="max-w-3xl mx-auto">

        <div className="bg-[#161616] border border-white/10 p-6 rounded-2xl mb-6">
          <h1 className="text-2xl font-bold">
            Welcome, {user.name} 
          </h1>
          <p className="text-white/50">{user.email}</p>

          <button
            onClick={() => window.open(`/${user.name}`, "_blank")}
            className="mt-3 bg-[#c8ff6e] text-black px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#d6ff85]"
          >
            View Public Profile
          </button>
        </div>

        {/* ADD LINK */}
        <div className="bg-[#161616] border border-white/10 p-6 rounded-2xl mb-6 space-y-3">

          <h2 className="font-semibold text-lg">Add New Link</h2>

          <input
            className="w-full bg-white/5 border border-white/10 p-3 rounded-lg outline-none focus:border-[#c8ff6e]"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            className="w-full bg-white/5 border border-white/10 p-3 rounded-lg outline-none focus:border-[#c8ff6e]"
            placeholder="URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />

          <button
            onClick={addLink}
            className="w-full bg-[#c8ff6e] text-black py-2 rounded-lg font-semibold hover:bg-[#d6ff85]"
          >
            Add Link
          </button>
        </div>

        {/* LINKS */}
        <div className="bg-[#161616] border border-white/10 p-6 rounded-2xl">

          <h2 className="font-semibold text-lg mb-4">Your Links</h2>

          {user.links && user.links.length > 0 ? (
            <div className="space-y-3">

              {user.links.map((link: any) => (
                <div
                  key={link._id}
                  className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/10"
                >

                  {/* LEFT */}
                  <div>
                    <p className="font-semibold">{link.title}</p>
                    <a
                      href={link.url}
                      target="_blank"
                      className="text-blue-400 text-sm"
                    >
                      {link.url}
                    </a>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex gap-3">

                    {/* EDIT */}
                    <button
                      className="text-blue-400 text-sm"
                      onClick={async () => {
                        const newTitle = prompt("Edit title", link.title);
                        const newUrl = prompt("Edit URL", link.url);

                        if (!newTitle || !newUrl) return;

                        const token = localStorage.getItem("token");

                        const res = await fetch(
                          `http://localhost:5000/api/edit-link/${link._id}`,
                          {
                            method: "PUT",
                            headers: {
                              "Content-Type": "application/json",
                              Authorization: token || "",
                            },
                            body: JSON.stringify({
                              title: newTitle,
                              url: newUrl,
                            }),
                          }
                        );

                        const data = await res.json();

                        if (res.ok) setUser(data);
                      }}
                    >
                      Edit
                    </button>

                    {/* DELETE */}
                    <button
                      className="text-red-400 text-sm"
                      onClick={async () => {
                        const token = localStorage.getItem("token");

                        const res = await fetch(
                          `http://localhost:5000/api/delete-link/${link._id}`,
                          {
                            method: "DELETE",
                            headers: {
                              Authorization: token || "",
                            },
                          }
                        );

                        const data = await res.json();

                        if (res.ok) setUser(data);
                      }}
                    >
                      Delete
                    </button>

                  </div>
                </div>
              ))}

            </div>
          ) : (
            <p className="text-white/40">No links yet</p>
          )}

        </div>
      </div>
    </div>
  );
}