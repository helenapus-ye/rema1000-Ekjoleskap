"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Ukjent feil");
      setAnswer(data.text || "(tomt svar)");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Spør modellen</h1>

      <form onSubmit={onSubmit} className="space-y-3">
        <textarea
          className="w-full rounded border p-3"
          rows={5}
          placeholder="Skriv prompten din her…"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <button
          type="submit"
          className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
          disabled={loading || !prompt.trim()}
        >
          {loading ? "Sender…" : "Send"}
        </button>
      </form>

      {error && (
        <div className="rounded border border-red-300 bg-red-50 p-3 text-red-700">
          {error}
        </div>
      )}

      {answer && (
        <section className="rounded border p-4">
          <h2 className="mb-2 font-medium">Svar</h2>
          <pre className="whitespace-pre-wrap">{answer}</pre>
        </section>
      )}
    </main>
  );
}
