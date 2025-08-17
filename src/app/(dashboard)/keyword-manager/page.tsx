'use client';
import React, { useState, useRef } from 'react';

interface KeywordStat {
  relKeyword: string;
  monthlyPcQcCnt: number;
  monthlyMobileQcCnt: number;
  compiScore: string;
}

export default function KeywordManagerPage() {
  const keywordRef = useRef<HTMLInputElement>(null);

  const [keywordStats, setKeywordStats] = useState<KeywordStat[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const keyword = keywordRef.current?.value;
      if (!keyword) {
        setError('Please enter a keyword');
        setIsLoading(false);
        return;
      }

      const response = await fetch(`/api/keyword-stats?keyword=${keyword}`);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error.message || 'Failed to fetch keyword stats');
      }

      const data = await response.json();
      console.log(data.keywordList);
      setKeywordStats(data.keywordList || []);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Keyword Manager</h1>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <div className="flex gap-4 mb-4">
          <input type="text" ref={keywordRef} placeholder="Enter keyword" className="w-full p-2 border rounded-md bg-gray-100 dark:bg-gray-700" />
          <button onClick={handleAnalyze} disabled={isLoading} className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400">
            {isLoading ? 'Analyzing...' : 'Analyze'}
          </button>
        </div>
        {error && <div className="text-red-500 mb-4">{error}</div>}
        <div>
          <h2 className="text-xl font-semibold mb-2">Results</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white dark:bg-gray-800">
              <thead>
                <tr>
                  <th className="py-2 px-4 border-b dark:border-gray-700">Keyword</th>
                  <th className="py-2 px-4 border-b dark:border-gray-700">Monthly PC Search Volume</th>
                  <th className="py-2 px-4 border-b dark:border-gray-700">Monthly Mobile Search Volume</th>
                  <th className="py-2 px-4 border-b dark:border-gray-700">Competition</th>
                </tr>
              </thead>
              <tbody>
                {keywordStats.map((stat, index) => (
                  <tr key={index}>
                    <td className="py-2 px-4 border-b dark:border-gray-700">{stat.relKeyword}</td>
                    <td className="py-2 px-4 border-b dark:border-gray-700">{stat.monthlyPcQcCnt}</td>
                    <td className="py-2 px-4 border-b dark:border-gray-700">{stat.monthlyMobileQcCnt}</td>
                    <td className="py-2 px-4 border-b dark:border-gray-700">{stat.compiScore}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
