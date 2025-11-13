import { useEffect, useState } from "react";
import { deleteUrl, getStats, getAllUrls } from "../api";

export default function UrlList({ onDelete }) {
  const [urls, setUrls] = useState([]);
  const [selectedUrl, setSelectedUrl] = useState(null);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [statsData, setStatsData] = useState(null);

  // Fetch all URLs
  useEffect(() => {
    const fetchUrls = async () => {
      try {
        const res = await getAllUrls();
        setUrls(res.data);
      } catch (err) {
        console.error("Error fetching URLs:", err);
      }
    };
    fetchUrls();
  }, []);

  // --- Handlers ---
  const openDeleteModal = (url) => {
    setSelectedUrl(url);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedUrl) return;
    await deleteUrl(selectedUrl.shortCode);
    setUrls((prev) =>
      prev.filter((u) => u.shortCode !== selectedUrl.shortCode)
    );
    if (onDelete) onDelete(selectedUrl.shortCode);
    setShowDeleteModal(false);
  };

  const handleStats = async (code) => {
    try {
      const res = await getStats(code);
      setStatsData(res.data);
      setShowStatsModal(true);
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto mt-12 px-4">
      {/* Empty State */}
      {urls.length === 0 ? (
        <div className="text-center bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg p-10 border border-gray-200">
          <p className="text-gray-600 text-lg font-medium">
            No short URLs yet 😴
          </p>
          <p className="text-sm text-gray-400 mt-2">
            Add a link using the form above to get started.
          </p>
        </div>
      ) : (
        <ul className="space-y-4">
          {urls.map((url) => (
            <li
              key={url.id}
              className="group bg-white/80 backdrop-blur-lg border border-gray-200 hover:border-blue-400 transition-all duration-300 p-5 rounded-2xl shadow-sm hover:shadow-xl hover:scale-[1.01]"
            >
              <div className="flex flex-col sm:flex-row justify-between gap-4">
                {/* URL Info */}
                <div className="space-y-2">
                  <div>
                    <label className="text-xs uppercase text-gray-500 font-semibold tracking-wider">
                      Short URL
                    </label>
                    <p>
                      <a
                        href={`http://localhost:5000/${url.shortCode}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 hover:text-blue-800 font-medium text-lg break-all transition"
                      >
                        {`http://localhost:5000/${url.shortCode}`}
                      </a>
                    </p>
                  </div>

                  <div>
                    <label className="text-xs uppercase text-gray-500 font-semibold tracking-wider">
                      Original URL
                    </label>
                    <p className="text-gray-700 text-sm break-words max-w-xl">
                      {url.originalUrl}
                    </p>
                  </div>

                  <div className="flex items-center text-gray-500 text-sm gap-2 mt-2">
                    <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md">
                      Clicks: {url.accessCount}
                    </span>
                    <span className="text-xs text-gray-400">
                      • Created{" "}
                      {new Date(url.createdAt).toLocaleDateString("en-IN", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex sm:flex-col gap-2 self-end sm:self-center">
                  <button
                    onClick={() => handleStats(url.shortCode)}
                    className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-5 py-2 rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition-all"
                  >
                    📊 View Stats
                  </button>
                  <button
                    onClick={() => openDeleteModal(url)}
                    className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-5 py-2 rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition-all"
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* === Stats Modal === */}
      {showStatsModal && statsData && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 animate-fadeIn relative">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-b pb-3">
              📈 URL Statistics
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>
                <span className="font-semibold">Original URL:</span>{" "}
                <a
                  href={statsData.originalUrl}
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  {statsData.originalUrl}
                </a>
              </p>
              <p>
                <span className="font-semibold">Short URL:</span>{" "}
                <a
                  href={statsData.shortUrl}
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  {statsData.shortUrl}
                </a>
              </p>
              <p>
                <span className="font-semibold">Clicks:</span>{" "}
                {statsData.accessCount}
              </p>
              <p>
                <span className="font-semibold">Created:</span>{" "}
                {new Date(statsData.createdAt).toLocaleString()}
              </p>
            </div>

            <button
              onClick={() => setShowStatsModal(false)}
              className="mt-8 bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded-lg font-medium shadow-md transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* === Delete Modal === */}
      {showDeleteModal && selectedUrl && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 text-center animate-fadeIn">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              ⚠️ Confirm Delete
            </h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this short URL?
            </p>
            <p className="text-blue-600 font-medium break-all mb-6">
              {`http://localhost:5000/${selectedUrl.shortCode}`}
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={handleDeleteConfirm}
                className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-2 rounded-lg font-medium shadow-md transition-all"
              >
                Delete
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-2 rounded-lg font-medium shadow-sm transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
