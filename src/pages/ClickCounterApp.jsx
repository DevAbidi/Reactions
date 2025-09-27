import React, { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "click_speed_scores_v2";
const resetScores = () => {
  if (window.confirm("Are you sure you want to clear all saved scores?")) {
    localStorage.removeItem(STORAGE_KEY);
    setScores([]);
  }
};

function downloadCSV(filename, rows) {
  const csv = [
    Object.keys(rows[0]).join(","),
    ...rows.map(r =>
      Object.values(r)
        .map(v => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    ),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export default function ClickSpeedTest() {
  const [timeLeft, setTimeLeft] = useState(60);
  const [isRunning, setIsRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [playerName, setPlayerName] = useState("");
  const [scores, setScores] = useState(() => {
    try {
      const s = localStorage.getItem(STORAGE_KEY);
      return s ? JSON.parse(s) : [];
    } catch {
      return [];
    }
  });

  // Save scores persistently
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
    } catch {}
  }, [scores]);

  // Timer logic
  useEffect(() => {
    if (!isRunning) return;
    if (timeLeft <= 0) {
      setIsRunning(false);
      finishGame();
      return;
    }
    const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, isRunning]);

  const handleClick = () => {
    if (!isRunning) {
      startGame();
    } else {
      setScore(prev => prev + 1);
    }
  };

  // ✅ Prevent holding space/enter from spamming
  const handleKeyDown = useCallback(
    e => {
      if ((e.code === "Space" || e.code === "Enter") && !e.repeat) {
        e.preventDefault();
        handleClick();
      }
    },
    [isRunning]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const startGame = () => {
    if (!playerName.trim()) {
      alert("⚠️ Please enter your name before starting!");
      return;
    }
    setTimeLeft(60);
    setScore(0);
    setIsRunning(true);
  };

  const finishGame = () => {
    const newEntry = {
      id: Date.now(),
      name: playerName,
      score,
      date: new Date().toLocaleString(),
    };
    const updated = [...scores, newEntry].sort((a, b) => b.score - a.score);
    setScores(updated);
  };

  const exportCSV = () => {
    if (!scores.length) return alert("No scores yet");
    downloadCSV("click_speed_scores.csv", scores);
  };

  // Rank finder
  const getRank = (name, score) => {
    const sorted = [...scores].sort((a, b) => b.score - a.score);
    const index = sorted.findIndex(s => s.name === name && s.score === score);
    return index >= 0 ? index + 1 : "-";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-100 to-white p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6 text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          🖱️ Click Speed Test (1 Minute)
        </h1>

        {/* Name Input */}
        {/* Name Input */}
<div className="mb-4 flex flex-col md:flex-row items-center justify-center gap-3">
  <input
    type="text"
    placeholder="Enter your name..."
    className="w-full md:w-1/2 px-4 py-2 border rounded-lg focus:ring focus:ring-indigo-400"
    value={playerName}
    onChange={e => setPlayerName(e.target.value)}
    disabled={isRunning}
  />
  <button
    onClick={startGame}
    disabled={isRunning || !playerName.trim()}
    className={`px-4 py-2 rounded-lg shadow text-white ${
      isRunning || !playerName.trim()
        ? "bg-slate-400 cursor-not-allowed"
        : "bg-indigo-600 hover:bg-indigo-700"
    }`}
  >
    Submit
  </button>
</div>


        {/* Click area */}
        <div
          onClick={handleClick}
          className={`w-full h-64 flex items-center justify-center rounded-xl border-4 ${
            isRunning ? "border-indigo-600 bg-indigo-50" : "border-slate-300 bg-slate-100"
          } cursor-pointer select-none text-2xl font-semibold text-slate-700`}
        >
          {isRunning ? (
            <div>
              <div>Clicks: <span className="text-indigo-600">{score}</span></div>
              <div>Time left: <span className="text-red-500">{timeLeft}s</span></div>
              <p className="mt-2 text-sm text-slate-500">(Click / Space / Enter)</p>
            </div>
          ) : (
            <div>
              {timeLeft === 60 ? (
                "Enter name, then Click / Press Space or Enter to Start"
              ) : (
                <>
                  <div className="mb-2">⏱️ Time's up!</div>
                  <div className="text-lg">
                    Final Score:{" "}
                    <span className="text-indigo-600">{score}</span> <br />
                    Rank:{" "}
                    <span className="text-emerald-600 font-bold">
                      #{getRank(playerName, score)}
                    </span>
                  </div>
                  <button
                    onClick={startGame}
                    className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700"
                  >
                    Play Again
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Scoreboard */}
        <div className="mt-6 text-left">
          <h2 className="text-xl font-semibold mb-3">🏆 Scoreboard</h2>
          {scores.length === 0 ? (
            <div className="text-slate-500">No scores yet. Play to see your rank!</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700">
                    <th className="px-3 py-2 border">Rank</th>
                    <th className="px-3 py-2 border">Name</th>
                    <th className="px-3 py-2 border">Score</th>
                    <th className="px-3 py-2 border">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {scores.map((s, i) => (
                    <tr key={s.id} className="text-center">
                      <td className="px-3 py-2 border">{i + 1}</td>
                      <td className="px-3 py-2 border">{s.name}</td>
                      <td className="px-3 py-2 border font-semibold text-indigo-600">
                        {s.score}
                      </td>
                      <td className="px-3 py-2 border text-sm text-slate-500">{s.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Export */}
          <div className="mt-4 flex justify-end gap-3">
            <button
              onClick={exportCSV}
              className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 shadow"
            >
              Export CSV
            </button>
             <button
    onClick={resetScores}
    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 shadow"
  >
    Reset Scores
  </button>
          </div>
        </div>
      </div>
    </div>
  );
}
