import React, { useState } from "react";

export default function CSSHelper() {
  const [color1, setColor1] = useState("#ff7eb3");
  const [color2, setColor2] = useState("#6a82fb");
  const [angle, setAngle] = useState(90);
  const [type, setType] = useState("linear");

  const gradient =
    type === "linear"
      ? `linear-gradient(${angle}deg, ${color1}, ${color2})`
      : `radial-gradient(circle, ${color1}, ${color2})`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`background: ${gradient};`);
    alert("✅ CSS copied to clipboard!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-2xl">
        <h1 className="text-2xl font-bold text-slate-800 mb-4 text-center">
          🎨 CSS Gradient Generator
        </h1>

        {/* Preview Box */}
        <div
          className="w-full h-48 rounded-lg shadow mb-6"
          style={{ background: gradient }}
        />

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block mb-1 font-medium">🎨 Color 1</label>
            <input
              type="color"
              value={color1}
              onChange={(e) => setColor1(e.target.value)}
              className="w-full h-10 cursor-pointer"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">🎨 Color 2</label>
            <input
              type="color"
              value={color2}
              onChange={(e) => setColor2(e.target.value)}
              className="w-full h-10 cursor-pointer"
            />
          </div>
        </div>

        {/* Gradient Type */}
        <div className="mb-4">
          <label className="block mb-2 font-medium">📐 Gradient Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border rounded-lg p-2"
          >
            <option value="linear">Linear</option>
            <option value="radial">Radial</option>
          </select>
        </div>

        {/* Angle (only for linear) */}
        {type === "linear" && (
          <div className="mb-4">
            <label className="block mb-2 font-medium">
              🎛 Gradient Angle: {angle}°
            </label>
            <input
              type="range"
              min="0"
              max="360"
              value={angle}
              onChange={(e) => setAngle(e.target.value)}
              className="w-full"
            />
          </div>
        )}

        {/* CSS Code Box */}
        <div className="bg-slate-900 text-green-400 font-mono text-sm p-3 rounded-lg overflow-x-auto mb-4">
          background: {gradient};
        </div>

        {/* Copy Button */}
        <button
          onClick={copyToClipboard}
          className="w-full py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700"
        >
          📋 Copy CSS
        </button>
      </div>
    </div>
  );
}
