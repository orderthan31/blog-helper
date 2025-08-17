import Link from 'next/link';
import React from 'react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      <aside className="w-64 bg-white dark:bg-gray-800 shadow-md">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Blog Helper</h1>
        </div>
        <nav className="mt-6">
          <ul>
            <li>
              <Link href="/dashboard" className="flex items-center px-6 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                <span>Dashboard</span>
              </Link>
            </li>
            <li>
              <Link href="/hashtag-generator" className="flex items-center px-6 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                <span>Hashtag Generator</span>
              </Link>
            </li>
            <li>
              <Link href="/image-converter" className="flex items-center px-6 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                <span>Image Converter</span>
              </Link>
            </li>
            <li>
              <Link href="/thumbnail-generator" className="flex items-center px-6 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                <span>Thumbnail Generator</span>
              </Link>
            </li>
            <li>
              <Link href="/keyword-manager" className="flex items-center px-6 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                <span>Keyword Manager</span>
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
      <main className="flex-1 p-10">
        {children}
      </main>
    </div>
  );
}
