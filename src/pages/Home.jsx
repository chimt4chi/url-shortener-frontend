import { useState } from "react";
import UrlForm from "../components/UrlForm";
import UrlList from "../components/UrlList";

export default function Home() {
  const [urls, setUrls] = useState([]);

  // Add new URL to list when created
  const handleCreate = (newUrl) => {
    setUrls((prev) => [newUrl, ...prev]);
  };

  // Remove deleted URL from list
  const handleDelete = (shortCode) => {
    setUrls((prev) => prev.filter((url) => url.shortCode !== shortCode));
  };

  // Optional: Update URL after edit
  const handleUpdate = (updatedUrl) => {
    setUrls((prev) =>
      prev.map((url) =>
        url.shortCode === updatedUrl.shortCode ? updatedUrl : url
      )
    );
  };

  return (
    <div className="p-6 text-center min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-4 text-blue-700">
        🔗 URL Shortener
      </h1>
      <UrlForm onCreate={handleCreate} />
      <UrlList urls={urls} onDelete={handleDelete} onUpdate={handleUpdate} />
    </div>
  );
}
