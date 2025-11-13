import { useState } from "react";
import { createShortUrl } from "../api";

export default function UrlForm({ onCreate }) {
  const [originalUrl, setOriginalUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!originalUrl.trim()) return;

    try {
      setLoading(true);
      const res = await createShortUrl({ originalUrl });
      onCreate(res.data); // 🔥 notify parent
      setOriginalUrl("");
    } catch (err) {
      console.error(err);
      alert("Failed to create short URL");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row items-center gap-2 w-full max-w-xl mx-auto mt-10"
    >
      <input
        type="url"
        value={originalUrl}
        onChange={(e) => setOriginalUrl(e.target.value)}
        placeholder="Enter your long URL..."
        className="w-full border border-gray-300 rounded-lg p-2 focus:ring focus:ring-blue-400"
        required
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        {loading ? "Shortening..." : "Shorten"}
      </button>
    </form>
  );
}
