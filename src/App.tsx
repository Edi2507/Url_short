import React, { useState } from "react";

function App() {
  const [inputUrl, setInputUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleShorten = () => {
    if (!inputUrl) return;

    // Mock shortening: just generate a random string
    const randomId = Math.random().toString(36).substring(2, 8);
    setShortUrl(`https://short.ly/${randomId}`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">URL Shortener</h1>

      <input
        type="url"
        placeholder="Enter your URL"
        value={inputUrl}
        onChange={(e) => setInputUrl(e.target.value)}
        className="border p-3 rounded w-full max-w-md mb-4 text-lg"
      />

      <button
        onClick={handleShorten}
        className="bg-blue-500 text-white px-6 py-3 rounded font-semibold hover:bg-blue-600 transition"
      >
        Shorten URL
      </button>

      {shortUrl && (
        <div className="mt-6 p-4 bg-white rounded shadow w-full max-w-md text-center">
          <p className="text-gray-700 mb-2">Your shortened URL:</p>
          <a
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 font-bold"
          >
            {shortUrl}
          </a>
        </div>
      )}
    </div>
  );
}

export default App;
