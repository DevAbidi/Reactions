import React, { useState } from "react";

export default function BMICalculator() {
  const [feet, setFeet] = useState("");
  const [inches, setInches] = useState("");
  const [weight, setWeight] = useState(""); // in kg
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (!feet || !weight || feet <= 0 || weight <= 0) {
      alert("⚠️ Please enter valid height and weight");
      return;
    }

    // convert to cm
    const heightCm =
      parseFloat(feet) * 30.48 + (parseFloat(inches) || 0) * 2.54;
    const hInMeters = heightCm / 100;

    const bmiValue = (weight / (hInMeters * hInMeters)).toFixed(2);
    setBmi(bmiValue);

    // BMI categories
    if (bmiValue < 18.5) {
      setCategory("Underweight");
    } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      setCategory("Normal Weight");
    } else if (bmiValue >= 25 && bmiValue < 29.9) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  };

  const resetForm = () => {
    setFeet("");
    setInches("");
    setWeight("");
    setBmi(null);
    setCategory("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-100 to-white p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          ⚖️ BMI Calculator
        </h1>

        {/* Height Inputs */}
        <div className="flex gap-3 mb-3">
          <input
            type="number"
            placeholder="Feet"
            value={feet}
            onChange={(e) => setFeet(e.target.value)}
            className="w-1/2 px-4 py-2 border rounded-lg focus:ring focus:ring-indigo-400"
          />
          <input
            type="number"
            placeholder="Inches"
            value={inches}
            onChange={(e) => setInches(e.target.value)}
            className="w-1/2 px-4 py-2 border rounded-lg focus:ring focus:ring-indigo-400"
          />
        </div>

        {/* Weight Input */}
        <div className="mb-4">
          <input
            type="number"
            placeholder="Enter weight (kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-indigo-400"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 justify-center">
          <button
            onClick={calculateBMI}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700"
          >
            Calculate
          </button>
          <button
            onClick={resetForm}
            className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600"
          >
            Reset
          </button>
        </div>

        {/* Result */}
        {bmi && (
          <div className="mt-6 bg-slate-50 p-4 rounded-lg border">
            <h2 className="text-xl font-semibold text-slate-800 mb-2">
              📊 Your Result
            </h2>
            <p>
              BMI: <span className="font-bold text-indigo-600">{bmi}</span>
            </p>
            <p>
              Category:{" "}
              <span
                className={`font-bold ${
                  category === "Normal Weight"
                    ? "text-emerald-600"
                    : category === "Underweight"
                    ? "text-yellow-600"
                    : "text-red-600"
                }`}
              >
                {category}
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
