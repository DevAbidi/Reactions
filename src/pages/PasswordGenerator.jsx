import React, { useState, useEffect } from "react";

const STORAGE_KEY = "password_gen_history_v1";

const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>/?`~";

function estimateStrength(pw) {
  // simple heuristic score 0..4
  let score = 0;
  if (!pw) return { score, label: "Very Weak" };
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw) && /[^A-Za-z0-9]/.test(pw)) score++;
  const labels = ["Very Weak", "Weak", "Fair", "Good", "Strong"];
  return { score, label: labels[Math.min(score, labels.length - 1)] };
}

function getCharset({ lower, upper, numbers, symbols }) {
  let set = "";
  if (lower) set += LOWER;
  if (upper) set += UPPER;
  if (numbers) set += NUMS;
  if (symbols) set += SYMBOLS;
  return set;
}

function randomFrom(str) {
  return str.charAt(Math.floor(Math.random() * str.length));
}

export default function PasswordGenerator() {
  const [length, setLength] = useState(12);
  const [lower, setLower] = useState(true);
  const [upper, setUpper] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(false);
  const [count, setCount] = useState(1);
  const [results, setResults] = useState([]); // array of {pw, id, time}
  const [history, setHistory] = useState(() => {
    try {
      const s = localStorage.getItem(STORAGE_KEY);
      return s ? JSON.parse(s) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {}
  }, [history]);

  const generatePassword = opts => {
    const charset = getCharset(opts);
    if (!charset) return "";
    // ensure at least one of each selected type when possible
    const required = [];
    if (opts.lower) required.push(randomFrom(LOWER));
    if (opts.upper) required.push(randomFrom(UPPER));
    if (opts.numbers) required.push(randomFrom(NUMS));
    if (opts.symbols) required.push(randomFrom(SYMBOLS));
    const restLen = Math.max(0, opts.length - required.length);
    let pwArr = [];
    for (let i = 0; i < restLen; i++) pwArr.push(randomFrom(charset));
    // add required chars and shuffle
    pwArr = pwArr.concat(required);
    for (let i = pwArr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pwArr[i], pwArr[j]] = [pwArr[j], pwArr[i]];
    }
    return pwArr.join("");
  };

  const handleGenerate = () => {
    const opts = { lower, upper, numbers, symbols, length };
    if (!getCharset(opts)) {
      alert("Pick at least one character set (lower/upper/numbers/symbols).");
      return;
    }
    const newResults = [];
    for (let i = 0; i < Math.max(1, Math.min(20, count)); i++) {
      const pw = generatePassword(opts);
      newResults.push({ id: Date.now() + "-" + i, pw, time: new Date().toLocaleString() });
    }
    setResults(newResults);
    // add first to history
    setHistory(prev => {
      const next = [{ ...newResults[0] }, ...prev].slice(0, 50);
      return next;
    });
  };

  const handleCopy = async pw => {
    try {
      await navigator.clipboard.writeText(pw);
      alert("✅ Password copied to clipboard");
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = pw;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        alert("✅ Password copied to clipboard");
      } catch {
        alert("Unable to copy. Please copy manually.");
      }
      document.body.removeChild(ta);
    }
  };

  const handleSaveAll = () => {
    if (!results.length) return alert("No generated passwords to save.");
    setHistory(prev => {
      const next = [...results.map(r => ({ ...r })), ...prev].slice(0, 50);
      return next;
    });
    alert("Saved generated passwords to history.");
  };

  const clearHistory = () => {
    if (!confirm("Clear saved password history?")) return;
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-100 to-white p-6">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4 text-center">
          🔐 Password Generator
        </h1>

        {/* Controls */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm text-slate-600">Length: {length}</label>
            <input
              type="range"
              min="4"
              max="64"
              value={length}
              onChange={e => setLength(Number(e.target.value))}
              className="w-full"
            />

            <div className="flex gap-3 flex-wrap mt-3">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={lower} onChange={e => setLower(e.target.checked)} />
                <span className="text-sm">Lowercase</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={upper} onChange={e => setUpper(e.target.checked)} />
                <span className="text-sm">Uppercase</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={numbers} onChange={e => setNumbers(e.target.checked)} />
                <span className="text-sm">Numbers</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={symbols} onChange={e => setSymbols(e.target.checked)} />
                <span className="text-sm">Symbols</span>
              </label>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <label className="text-sm">Count (1-20)</label>
              <input
                type="number"
                min="1"
                max="20"
                value={count}
                onChange={e => setCount(Number(e.target.value))}
                className="w-20 px-2 py-1 border rounded"
              />
            </div>

            <div className="mt-4 flex gap-3">
              <button
                onClick={handleGenerate}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700"
              >
                Generate
              </button>
              <button
                onClick={() => { setResults([]); }}
                className="px-4 py-2 bg-slate-300 text-slate-800 rounded-lg shadow hover:bg-slate-400"
              >
                Clear Results
              </button>
              <button
                onClick={handleSaveAll}
                disabled={!results.length}
                className="px-4 py-2 bg-emerald-500 text-white rounded-lg shadow hover:bg-emerald-600 disabled:opacity-50"
              >
                Save All to History
              </button>
            </div>
          </div>

          {/* Strength / preview box */}
          <div className="bg-slate-50 p-3 rounded-lg border">
            <h2 className="text-sm font-semibold text-slate-700 mb-2">Preview & Strength</h2>
            {results.length ? (
              <>
                <div className="space-y-3">
                  {results.slice(0, 5).map((r, idx) => {
                    const { score, label } = estimateStrength(r.pw);
                    const pct = ((score / 4) * 100) | 0;
                    return (
                      <div key={r.id} className="flex items-center justify-between gap-3">
                        <div className="flex-1">
                          <div className="font-mono truncate">{r.pw}</div>
                          <div className="text-xs text-slate-500">{r.time}</div>
                          <div className="mt-1 text-xs">{label}</div>
                        </div>
                        <div className="flex-shrink-0 text-right">
                          <div className="mb-2 text-sm font-semibold">{label}</div>
                          <div className="w-28 h-2 bg-slate-200 rounded overflow-hidden">
                            <div
                              style={{ width: `${pct}%` }}
                              className={`h-full ${pct >= 75 ? "bg-emerald-500" : pct >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="text-sm text-slate-500">No passwords yet — generate to preview strength.</div>
            )}
          </div>
        </div>

        {/* Results list */}
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-2">Generated Passwords</h2>
          {results.length === 0 ? (
            <div className="text-slate-500">No results. Click Generate to create passwords.</div>
          ) : (
            <div className="space-y-2">
              {results.map(r => {
                const { label } = estimateStrength(r.pw);
                return (
                  <div key={r.id} className="flex items-center justify-between gap-3 p-3 border rounded">
                    <div className="flex-1">
                      <div className="font-mono truncate">{r.pw}</div>
                      <div className="text-xs text-slate-500">{r.time} — {label}</div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleCopy(r.pw)}
                        className="px-3 py-1 bg-emerald-500 text-white rounded hover:bg-emerald-600"
                      >
                        Copy
                      </button>
                      <button
                        onClick={() => {
                          setHistory(prev => [{ ...r }, ...prev].slice(0, 50));
                          alert("Saved to history");
                        }}
                        className="px-3 py-1 bg-slate-200 rounded hover:bg-slate-300"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* History */}
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">History (saved passwords)</h2>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  if (!history.length) return alert("No history to copy.");
                  const csv = history.map(h => `${h.time},${h.pw}`).join("\n");
                  const blob = new Blob([csv], { type: "text/csv" });
                  const link = document.createElement("a");
                  link.href = URL.createObjectURL(blob);
                  link.download = "password_history.csv";
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700"
              >
                Export CSV
              </button>
              <button
                onClick={clearHistory}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Clear History
              </button>
            </div>
          </div>

          {history.length === 0 ? (
            <div className="text-slate-500 mt-2">No saved passwords yet.</div>
          ) : (
            <div className="mt-3 space-y-2">
              {history.map((h, i) => (
                <div key={h.id || i} className="flex items-center justify-between gap-3 p-2 border rounded">
                  <div className="flex-1">
                    <div className="font-mono truncate">{h.pw}</div>
                    <div className="text-xs text-slate-500">{h.time}</div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleCopy(h.pw)}
                      className="px-3 py-1 bg-emerald-500 text-white rounded hover:bg-emerald-600"
                    >
                      Copy
                    </button>
                    <button
                      onClick={() => {
                        setHistory(prev => prev.filter(x => x !== h));
                      }}
                      className="px-3 py-1 bg-slate-200 rounded hover:bg-slate-300"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
    </div>
  );
}
