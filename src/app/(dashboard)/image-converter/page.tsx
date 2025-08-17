'use client';
import React, { useState } from 'react';

interface ConversionTask {
  file: File;
  status: 'waiting' | 'converting' | 'converted' | 'error';
  result?: string;
}

export default function ImageConverterPage() {
  const [tasks, setTasks] = useState<ConversionTask[]>([]);
  const [isConverting, setIsConverting] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const newTasks: ConversionTask[] = Array.from(event.target.files).map((file) => ({
        file,
        status: 'waiting',
      }));
      setTasks(newTasks);
    }
  };

  const handleConvert = async () => {
    setIsConverting(true);

    for (let i = 0; i < tasks.length; i++) {
      try {
        setTasks((prev) => {
          const newTasks = [...prev];
          newTasks[i].status = 'converting';
          return newTasks;
        });

        const result = await convertFileToWebP(tasks[i].file);

        setTasks((prev) => {
          const newTasks = [...prev];
          newTasks[i].status = 'converted';
          newTasks[i].result = result;
          return newTasks;
        });
      } catch (error) {
        console.error(error);
        setTasks((prev) => {
          const newTasks = [...prev];
          newTasks[i].status = 'error';
          return newTasks;
        });
      }
    }

    setIsConverting(false);
  };

  const convertFileToWebP = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0);
            const webpDataUrl = canvas.toDataURL('image/webp');
            resolve(webpDataUrl);
          } else {
            reject(new Error('Could not get canvas context'));
          }
        };
        img.onerror = reject;
        if (event.target?.result) {
          img.src = event.target.result as string;
        }
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Image to WebP Converter</h1>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <div className="flex flex-col gap-4">
          <input
            type="file"
            multiple
            onChange={handleFileChange}
            className="w-full p-2 border rounded-md bg-gray-100 dark:bg-gray-700"
            disabled={isConverting}
          />
          <button
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            onClick={handleConvert}
            disabled={tasks.length === 0 || isConverting}
          >
            {isConverting ? 'Converting...' : 'Convert to WebP'}
          </button>
          <div className="mt-4">
            {tasks.map((task, index) => (
              <div key={index} className="flex items-center justify-between p-2 border-b dark:border-gray-700">
                <span>{task.file.name}</span>
                {task.status === 'waiting' && <span className="text-gray-500">Waiting...</span>}
                {task.status === 'converting' && (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-900 dark:border-white"></div>
                    <span className="ml-2">Converting...</span>
                  </div>
                )}
                {task.status === 'converted' && task.result && (
                  <a
                    href={task.result}
                    download={task.file.name.replace(/\.[^/.]+$/, '.webp')}
                    className="px-4 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                  >
                    Download
                  </a>
                )}
                {task.status === 'error' && <span className="text-red-500">Error</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
