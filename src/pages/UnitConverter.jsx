// src/pages/UnitConverter.jsx
import { useState } from "react";

function UnitConverter() {
  const [category, setCategory] = useState("length");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [value, setValue] = useState("");
  const [result, setResult] = useState("");

  const units = {
    length: ["meter", "kilometer", "mile", "foot"],
    weight: ["kilogram", "gram", "pound", "ounce"],
    temperature: ["celsius", "fahrenheit", "kelvin"],
  };

  const convert = () => {
    let val = parseFloat(value);
    if (isNaN(val)) {
      setResult("⚠️ Please enter a valid number");
      return;
    }

    let converted = val;

    if (category === "length") {
      const factors = { meter: 1, kilometer: 1000, mile: 1609.34, foot: 0.3048 };
      converted = (val * factors[from]) / factors[to];
    } else if (category === "weight") {
      const factors = { kilogram: 1, gram: 0.001, pound: 0.453592, ounce: 0.0283495 };
      converted = (val * factors[from]) / factors[to];
    } else if (category === "temperature") {
      if (from === "celsius" && to === "fahrenheit") converted = (val * 9) / 5 + 32;
      else if (from === "fahrenheit" && to === "celsius") converted = ((val - 32) * 5) / 9;
      else if (from === "celsius" && to === "kelvin") converted = val + 273.15;
      else if (from === "kelvin" && to === "celsius") converted = val - 273.15;
      else if (from === "fahrenheit" && to === "kelvin")
        converted = ((val - 32) * 5) / 9 + 273.15;
      else if (from === "kelvin" && to === "fahrenheit")
        converted = ((val - 273.15) * 9) / 5 + 32;
      else converted = val;
    }

    setResult(`${val} ${from} = ${converted.toFixed(2)} ${to}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6">
      <div className="bg-white/20 backdrop-blur-lg rounded-2xl shadow-xl p-8 w-full max-w-md text-white">
        <h1 className="text-3xl font-extrabold mb-6 text-center">🔄 Unit Converter</h1>

        {/* Category Selector */}
        <div className="mb-4">
          <label className="font-semibold block mb-1">Category:</label>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setFrom("");
              setTo("");
            }}
            className="w-full border-none rounded-lg p-2 text-black focus:ring-2 focus:ring-indigo-300"
          >
            <option value="length">Length</option>
            <option value="weight">Weight</option>
            <option value="temperature">Temperature</option>
          </select>
        </div>

        {/* From & To */}
        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <label className="font-semibold block mb-1">From:</label>
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full border-none rounded-lg p-2 text-black focus:ring-2 focus:ring-indigo-300"
            >
              <option value="">Select</option>
              {units[category].map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="font-semibold block mb-1">To:</label>
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full border-none rounded-lg p-2 text-black focus:ring-2 focus:ring-indigo-300"
            >
              <option value="">Select</option>
              {units[category].map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Value Input */}
        <div className="mb-4">
          <label className="font-semibold block mb-1">Value:</label>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full border-none rounded-lg p-2 text-white focus:ring-2 focus:ring-indigo-300"
            placeholder="Enter value"
          />
        </div>

        {/* Convert Button */}
        <button
          onClick={convert}
          className="w-full bg-indigo-600 hover:bg-indigo-700 transition-colors text-white py-2 rounded-lg font-bold shadow-md"
        >
          Convert
        </button>

        {/* Result */}
        {result && (
          <div className="mt-6 p-4 rounded-lg bg-white/30 text-center font-bold text-lg">
            {result}
          </div>
        )}
      </div>
    </div>
  );
}

export default UnitConverter;
