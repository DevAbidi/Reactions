import React, { useState, useEffect } from "react";

const STORAGE_KEY = "expenses_v1";

export default function ExpenseTracker() {
  const [amount, setAmount] = useState("");
  const [desc, setDesc] = useState("");
  const [type, setType] = useState("expense"); // income / expense
  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  const addTransaction = () => {
    if (!amount || !desc) {
      alert("⚠️ Please fill all fields");
      return;
    }
    const newEntry = {
      id: Date.now(),
      amount: parseFloat(amount),
      desc,
      type,
      date: new Date().toLocaleString(),
    };
    setExpenses([newEntry, ...expenses]);
    setAmount("");
    setDesc("");
  };

  const deleteTransaction = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const resetAll = () => {
    if (window.confirm("⚠️ This will clear all records. Continue?")) {
      setExpenses([]);
    }
  };

  // Calculate totals
  const income = expenses
    .filter((e) => e.type === "income")
    .reduce((acc, cur) => acc + cur.amount, 0);

  const expense = expenses
    .filter((e) => e.type === "expense")
    .reduce((acc, cur) => acc + cur.amount, 0);

  const balance = income - expense;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-100 to-white p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4 text-center">
          💰 Expense Tracker
        </h1>

        {/* Input Section */}
        <div className="flex flex-col md:flex-row gap-3 mb-4">
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full md:w-1/4 px-4 py-2 border rounded-lg focus:ring focus:ring-indigo-400"
          />
          <input
            type="text"
            placeholder="Description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full md:w-1/2 px-4 py-2 border rounded-lg focus:ring focus:ring-indigo-400"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full md:w-1/4 px-4 py-2 border rounded-lg"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div className="flex gap-3 mb-6 justify-center">
          <button
            onClick={addTransaction}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700"
          >
            Add
          </button>
          <button
            onClick={resetAll}
            className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600"
          >
            Reset All
          </button>
        </div>

        {/* Balance Overview */}
        <div className="grid grid-cols-3 gap-4 mb-6 text-center">
          <div className="bg-emerald-100 p-3 rounded-lg">
            <h3 className="font-semibold text-emerald-700">Income</h3>
            <p className="text-xl font-bold text-emerald-800">+{income}</p>
          </div>
          <div className="bg-red-100 p-3 rounded-lg">
            <h3 className="font-semibold text-red-700">Expense</h3>
            <p className="text-xl font-bold text-red-800">-{expense}</p>
          </div>
          <div className="bg-slate-100 p-3 rounded-lg">
            <h3 className="font-semibold text-slate-700">Balance</h3>
            <p
              className={`text-xl font-bold ${
                balance >= 0 ? "text-emerald-700" : "text-red-700"
              }`}
            >
              {balance}
            </p>
          </div>
        </div>

        {/* Transaction List */}
        <h2 className="text-xl font-semibold mb-2">📋 Transactions</h2>
        {expenses.length === 0 ? (
          <p className="text-slate-500">No transactions yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700">
                  <th className="px-3 py-2 border">Type</th>
                  <th className="px-3 py-2 border">Description</th>
                  <th className="px-3 py-2 border">Amount</th>
                  <th className="px-3 py-2 border">Date</th>
                  <th className="px-3 py-2 border">Action</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((e) => (
                  <tr key={e.id} className="text-center">
                    <td
                      className={`px-3 py-2 border font-semibold ${
                        e.type === "income"
                          ? "text-emerald-600"
                          : "text-red-600"
                      }`}
                    >
                      {e.type}
                    </td>
                    <td className="px-3 py-2 border">{e.desc}</td>
                    <td className="px-3 py-2 border">{e.amount}</td>
                    <td className="px-3 py-2 border text-sm text-slate-500">
                      {e.date}
                    </td>
                    <td className="px-3 py-2 border">
                      <button
                        onClick={() => deleteTransaction(e.id)}
                        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
