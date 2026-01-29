'use client';

import { useState } from 'react';

export default function Home() {
  const [text, setText] = useState('');
  const [pastes, setPastes] = useState<string[]>([]);

  const savePaste = () => {
    if (text.trim() === '') return;
    setPastes([text, ...pastes]);
    setText('');
  };

  const deletePaste = (indexToDelete: number) => {
    setPastes(pastes.filter((_, index) => index !== indexToDelete));
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-4">Pastebin Lite</h1>

      {/* Textarea */}
      <textarea
        className="w-full p-3 border rounded mb-4"
        rows={6}
        placeholder="Paste your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* Save Button */}
      <button
        onClick={savePaste}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-6"
      >
        Save Paste
      </button>

      {/* Saved Pastes */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Saved Pastes</h2>

        {pastes.length === 0 && (
          <p className="text-gray-500">No pastes yet.</p>
        )}

        {pastes.map((paste, index) => (
          <div
            key={index}
            className="bg-white p-4 mb-2 rounded border flex justify-between items-start"
          >
            <pre className="whitespace-pre-wrap">{paste}</pre>

            <button
              onClick={() => deletePaste(index)}
              className="ml-4 text-sm text-red-600 hover:underline"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
