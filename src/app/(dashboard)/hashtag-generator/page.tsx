'use client';
import React, { useRef } from 'react';

export default function HashtagGeneratorPage() {
  const textInputRef = useRef<HTMLTextAreaElement>(null);
  const hashtagsOutputRef = useRef<HTMLTextAreaElement>(null);

  const handleGenerateHashtags = () => {
    if (textInputRef.current && hashtagsOutputRef.current) {
      const generatedHashtags = textInputRef.current.value
        .split(/\s+/)
        .filter((word) => word.length > 0)
        .map((word) => `#${word}`)
        .join(' ');
      hashtagsOutputRef.current.value = generatedHashtags;
    }
  };

  const handleCopy = () => {
    if (hashtagsOutputRef.current) {
      hashtagsOutputRef.current.select();
      navigator.clipboard.writeText(hashtagsOutputRef.current.value);
      alert('Copied to clipboard!');
    }
  };

  const handleClear = () => {
    if (textInputRef.current && hashtagsOutputRef.current) {
      textInputRef.current.value = '';
      hashtagsOutputRef.current.value = '';
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Hashtag Generator</h1>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <div className="flex flex-col gap-4">
          <textarea
            className="w-full h-40 p-4 border rounded-md bg-gray-100 dark:bg-gray-700"
            placeholder="Enter your text here..."
            ref={textInputRef}
          />
          <div className="flex gap-4">
            <button
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              onClick={handleGenerateHashtags}
            >
              Generate Hashtags
            </button>
            <button
              className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
              onClick={handleCopy}
            >
              Copy
            </button>
            <button
              className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              onClick={handleClear}
            >
              Clear
            </button>
          </div>
          <textarea
            className="w-full h-40 p-4 border rounded-md bg-gray-100 dark:bg-gray-700"
            placeholder="Your hashtags will appear here..."
            ref={hashtagsOutputRef}
            readOnly
          />
        </div>
      </div>
    </div>
  );
}
