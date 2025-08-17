'use client';
import React, { useRef, useState } from 'react';

export default function ThumbnailGeneratorPage() {
  const [backgroundImage, setBackgroundImage] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setBackgroundImage(event.target.files[0]);
    }
  };

  const handleTitleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  };

  const handleSubtitleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSubtitle(event.target.value);
  };

  const generateThumbnail = async () => {
    if (!backgroundImage || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const nanumSquareBold = new FontFace('NanumSquareB', 'url(https://cdn.jsdelivr.net/gh/moonspam/NanumSquare@2.0/NanumSquareB.woff2)');
    const nanumSquareRegular = new FontFace('NanumSquareR', 'url(https://cdn.jsdelivr.net/gh/moonspam/NanumSquare@2.0/NanumSquareR.woff2)');

    try {
      await Promise.all([nanumSquareBold.load(), nanumSquareRegular.load()]);
      document.fonts.add(nanumSquareBold);
      document.fonts.add(nanumSquareRegular);
    } catch (err) {
      console.error(err);
      alert('Failed to load fonts. Using default font.');
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        canvas.width = 1280;
        canvas.height = 720;

        // Draw background image
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Add dim overlay
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const wrapText = (context: CanvasRenderingContext2D, text: string, maxWidth: number) => {
          const words = text.split(' ');
          let line = '';
          const lines = [];

          for (let n = 0; n < words.length; n++) {
            const testLine = line + words[n] + ' ';
            const metrics = context.measureText(testLine);
            const testWidth = metrics.width;
            if (testWidth > maxWidth && n > 0) {
              lines.push(line);
              line = words[n] + ' ';
            } else {
              line = testLine;
            }
          }
          lines.push(line);
          return lines;
        };

        // Title
        ctx.fillStyle = 'white';
        ctx.font = 'bold 72px NanumSquareB';
        const titleLines = wrapText(ctx, title, 1000);

        // Subtitle
        ctx.font = 'normal 48px NanumSquareR';
        const subtitleLines = subtitle ? wrapText(ctx, subtitle, 1000) : [];

        const titleHeight = titleLines.length * 80;
        const subtitleHeight = subtitleLines.length * 50;
        const totalHeight = titleHeight + (subtitle ? subtitleHeight + 20 : 0);

        let y = (canvas.height - totalHeight) / 2;

        ctx.font = 'bold 72px NanumSquareB';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';

        for (let i = 0; i < titleLines.length; i++) {
          ctx.fillText(titleLines[i], canvas.width / 2, y + i * 80);
        }

        if (subtitle) {
          y += titleHeight + 20;
          ctx.font = 'normal 48px NanumSquareR';
          for (let i = 0; i < subtitleLines.length; i++) {
            ctx.fillText(subtitleLines[i], canvas.width / 2, y + i * 50);
          }
        }

        setThumbnailUrl(canvas.toDataURL('image/png'));
      };
      if (event.target?.result) {
        img.src = event.target.result as string;
      }
    };
    reader.readAsDataURL(backgroundImage);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Thumbnail Generator</h1>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <div className="flex flex-col gap-4">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Background Image</label>
            <input type="file" accept="image/*" onChange={handleImageChange} className="w-full p-2 border rounded-md bg-gray-100 dark:bg-gray-700" />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Title</label>
            <input type="text" value={title} onChange={handleTitleChange} className="w-full p-2 border rounded-md bg-gray-100 dark:bg-gray-700" />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Subtitle</label>
            <input type="text" value={subtitle} onChange={handleSubtitleChange} className="w-full p-2 border rounded-md bg-gray-100 dark:bg-gray-700" />
          </div>
          <button onClick={generateThumbnail} className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            Generate Thumbnail
          </button>
          <div className="mt-4">
            <canvas ref={canvasRef} className="w-full border rounded-md"></canvas>
          </div>
          {thumbnailUrl && (
            <div className="mt-4">
              <a href={thumbnailUrl} download="thumbnail.png" className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                Download Thumbnail
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
