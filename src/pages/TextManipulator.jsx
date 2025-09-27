import React, { useState } from "react";

export default function TextManipulator() {
  const [text, setText] = useState("");

  // Handlers
  const handleUppercase = () => {
    setText(text.toUpperCase());
  };

  const handleLowercase = () => {
    setText(text.toLowerCase());
  };

  const handleClear = () => {
    setText("");
  };

  const handleCopy = () => {
    if (!text.trim()) return alert("⚠️ Nothing to copy!");
    navigator.clipboard.writeText(text);
    alert("✅ Text copied to clipboard!");
  };

  const handleRemoveSpaces = () => {
    setText(text.replace(/\s+/g, " ").trim());
  };

  // Text summary
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;
  const readingTime = (wordCount * 0.008).toFixed(2); // ~125 wpm

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-100 to-white p-6">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4 text-center">
          ✍️ Text Manipulator
        </h1>

        {/* Textarea */}
        <textarea
          className="w-full h-48 p-3 border rounded-lg focus:ring focus:ring-indigo-400 text-slate-700"
          placeholder="Type or paste your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 mt-4">
          <button
            onClick={handleUppercase}
            disabled={!text.trim()}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 disabled:bg-slate-400"
          >
            UPPERCASE
          </button>
          <button
            onClick={handleLowercase}
            disabled={!text.trim()}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 disabled:bg-slate-400"
          >
            lowercase
          </button>
          <button
            onClick={handleRemoveSpaces}
            disabled={!text.trim()}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 disabled:bg-slate-400"
          >
            Remove Extra Spaces
          </button>
          <button
            onClick={handleCopy}
            disabled={!text.trim()}
            className="px-4 py-2 bg-emerald-600 text-white rounded-lg shadow hover:bg-emerald-700 disabled:bg-slate-400"
          >
            Copy Text
          </button>
          <button
            onClick={handleClear}
            disabled={!text.trim()}
            className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 disabled:bg-slate-400"
          >
            Clear
          </button>
        </div>

        {/* Summary */}
        <div className="mt-6 bg-slate-50 p-4 rounded-lg border">
          <h2 className="text-xl font-semibold text-slate-800 mb-2">
            📊 Text Summary
          </h2>
          <p>Words: <span className="font-bold">{wordCount}</span></p>
          <p>Characters: <span className="font-bold">{charCount}</span></p>
          <p>Estimated Reading Time: <span className="font-bold">{readingTime} minutes</span></p>
        </div>

        {/* Preview */}
        <div className="mt-6 bg-slate-50 p-4 rounded-lg border">
          <h2 className="text-xl font-semibold text-slate-800 mb-2">
            👀 Preview
          </h2>
          <p className="text-slate-700 whitespace-pre-wrap">
            {text || "Nothing to preview..."}
          </p>
        </div>
      </div>
    </div>
  );
}
