"use client";

import { useState } from "react";

export default function Home() {

  const [note, setNote] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  async function summarizeNote() {

    if (!note) return;

    setLoading(true);

    try {

      const response = await fetch("/api/summarize", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          text: note,
        }),
      });

      const data = await response.json();

      setSummary(data.summary);

    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">

      {/* Navbar */}
      <nav className="flex justify-between items-center mb-16">
        <h1 className="text-3xl font-bold">
          NeuroVault
        </h1>

        <button className="bg-white text-black px-5 py-2 rounded-xl font-semibold">
          Login
        </button>
      </nav>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          AI Note Summarizer
        </h2>

        <p className="text-gray-400 text-center mt-4">
          Paste your notes and let AI summarize them instantly.
        </p>

        {/* Text Area */}
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Paste your notes here..."
          className="w-full h-64 mt-10 bg-white/5 border border-white/10 rounded-3xl p-6 outline-none text-lg"
        />

        {/* Button */}
        <button
          onClick={summarizeNote}
          className="mt-6 bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition"
        >
          {loading ? "Summarizing..." : "Summarize with AI"}
        </button>

        {/* Output */}
        {summary && (

          <div className="mt-10 bg-white/5 border border-white/10 rounded-3xl p-6">

            <h3 className="text-2xl font-bold mb-4">
              AI Summary
            </h3>

            <p className="text-gray-300 leading-8">
              {summary}
            </p>

          </div>
        )}

      </section>
    </main>
  );
}