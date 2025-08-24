import { useState } from "react";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [answers, setAnswers] = useState<{chatgpt?: string; grok?: string}>({});
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAnswers({});
    const res = await fetch("/api/askhub", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({question: query}),
    });
    const data = await res.json();
    setAnswers(data);
    setLoading(false);
  };

  return (
    <div>
      <form onSubmit={handleSearch} className="w-full max-w-xl mx-auto relative">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="w-full rounded-full border-2 border-indigo-300 px-6 py-3 text-lg focus:outline-none shadow focus:border-purple-400"
          placeholder="Type your question…"
        />
        <button className="absolute right-2 top-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-full font-semibold shadow hover:scale-105 transition">
          {loading ? "Thinking..." : "Search"}
        </button>
      </form>
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        {answers.chatgpt && (
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-indigo-500">
            <div className="font-bold mb-2">ChatGPT</div>
            <div>{answers.chatgpt}</div>
          </div>
        )}
        {answers.grok && (
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-purple-500">
            <div className="font-bold mb-2">Grok (xAI)</div>
            <div>{answers.grok}</div>
          </div>
        )}
      </div>
    </div>
  );
}