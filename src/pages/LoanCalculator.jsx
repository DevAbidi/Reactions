import React, { useState } from "react";

export default function LoanCalculator() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [time, setTime] = useState("");
  const [emi, setEmi] = useState(null);

  const calculateEMI = () => {
    const P = parseFloat(principal);
    const r = parseFloat(rate) / 12 / 100; // monthly interest
    const n = parseFloat(time) * 12; // total months

    if (P > 0 && r > 0 && n > 0) {
      const emiValue =
        (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      setEmi(emiValue.toFixed(2));
    } else {
      alert("⚠️ Please enter valid values for all fields");
    }
  };

  const resetCalculator = () => {
    setPrincipal("");
    setRate("");
    setTime("");
    setEmi(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-100 to-white p-6">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-4 text-center">
          💰 Loan / EMI Calculator (₨)
        </h1>

        <div className="space-y-4">
          <input
            type="number"
            placeholder="Principal Amount (₨)"
            className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-300"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
          />
          <input
            type="number"
            placeholder="Annual Interest Rate (%)"
            className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-300"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />
          <input
            type="number"
            placeholder="Time (in years)"
            className="w-full p-2 border rounded-lg focus:ring focus:ring-indigo-300"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <div className="flex gap-3">
            <button
              onClick={calculateEMI}
              className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
            >
              Calculate
            </button>
            <button
              onClick={resetCalculator}
              className="flex-1 bg-slate-400 text-white px-4 py-2 rounded-lg hover:bg-slate-500"
            >
              Reset
            </button>
          </div>
        </div>

        {emi && (
          <div className="mt-6 p-4 border rounded-lg bg-indigo-50 text-center">
            <h2 className="text-lg font-semibold text-slate-700">
              📊 Your Result
            </h2>
            <p className="mt-2 text-xl font-bold text-indigo-600">
              EMI: ₨ {emi} / month
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
