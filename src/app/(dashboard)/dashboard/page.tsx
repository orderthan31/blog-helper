import React from 'react';

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-2">Hashtag Generator</h2>
          <p className="text-gray-600 dark:text-gray-400">Generate hashtags from your text quickly and easily.</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-2">Image to WebP Converter</h2>
          <p className="text-gray-600 dark:text-gray-400">Convert your images to the modern WebP format.</p>
        </div>
      </div>
    </div>
  );
}
