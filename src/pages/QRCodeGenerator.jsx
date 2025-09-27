import React, { useEffect, useState } from "react";

const STORAGE_KEY = "qr_generator_history_v1";

export default function QRCodeGenerator() {
  const [text, setText] = useState("");
  const [size, setSize] = useState(300); // px
  const [ecc, setEcc] = useState("M"); // L, M, Q, H
  const [margin, setMargin] = useState(4); // quiet zone
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [qrUrl, setQrUrl] = useState("");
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

  const buildApiUrl = (data) => {
    // using api.qrserver.com (goqr.me)
    const base = "https://api.qrserver.com/v1/create-qr-code/";
    // example: ?data=Hello&size=300x300&ecc=M&margin=4&color=000000&bgcolor=ffffff
    const params = new URLSearchParams();
    params.set("data", data);
    params.set("size", `${size}x${size}`);
    params.set("ecc", ecc);
    params.set("margin", String(margin));
    // api expects colors without '#', hex without hash, lowercase or uppercase both ok
    params.set("color", fgColor.replace("#", ""));
    params.set("bgcolor", bgColor.replace("#", ""));
    // use format=png for explicit PNG
    params.set("format", "png");
    return `${base}?${params.toString()}`;
  };

  const handleGenerate = () => {
    if (!text.trim()) {
      alert("⚠️ Please enter text or URL to generate QR code.");
      return;
    }
    const url = buildApiUrl(text.trim());
    setQrUrl(url);
    // add to history (most recent first)
    const entry = {
      id: Date.now(),
      text: text.trim(),
      url,
      size,
      ecc,
      margin,
      fgColor,
      bgColor,
      time: new Date().toLocaleString(),
    };
    setHistory(prev => [entry, ...prev].slice(0, 50));
  };

  const handleDownload = async (filename = "qr-code.png") => {
    if (!qrUrl) return alert("Generate a QR code first.");
    try {
      const res = await fetch(qrUrl);
      if (!res.ok) throw new Error("Failed to fetch image");
      const blob = await res.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      // revoke object URL after short time
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
    } catch (err) {
      alert("Download failed: " + err.message);
    }
  };

  const handleCopyUrl = async () => {
    if (!qrUrl) return alert("Generate first.");
    try {
      await navigator.clipboard.writeText(qrUrl);
      alert("✅ QR image URL copied to clipboard.");
    } catch {
      alert("Could not copy. Your browser may block clipboard access.");
    }
  };

  const clearHistory = () => {
    if (!confirm("Clear QR history?")) return;
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const removeHistoryItem = (id) => {
    setHistory(prev => prev.filter(h => h.id !== id));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-100 to-white p-6">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4 text-center">
          🔲 QR Code Generator
        </h1>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-600">Text or URL</label>
            <textarea
              rows="4"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text or URL to encode (e.g. https://example.com)"
              className="w-full p-3 mt-1 border rounded-lg focus:ring focus:ring-indigo-300"
            />

            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-slate-600">Size: {size}px</label>
                <input
                  type="range"
                  min="100"
                  max="1000"
                  step="10"
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600">Margin: {margin}</label>
                <input
                  type="number"
                  min="0"
                  max="20"
                  value={margin}
                  onChange={(e) => setMargin(Number(e.target.value))}
                  className="w-full p-2 border rounded"
                />
              </div>
            </div>

            <div className="mt-3 flex gap-3 items-center">
              <div>
                <label className="text-sm text-slate-600 block">Error correction</label>
                <select value={ecc} onChange={e => setEcc(e.target.value)} className="p-2 border rounded">
                  <option value="L">L (Low ~ 7%)</option>
                  <option value="M">M (Medium ~ 15%)</option>
                  <option value="Q">Q (Quartile ~ 25%)</option>
                  <option value="H">H (High ~ 30%)</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-slate-600 block">Foreground</label>
                <input type="color" value={fgColor} onChange={e => setFgColor(e.target.value)} className="w-12 h-10 p-0 border rounded" />
              </div>

              <div>
                <label className="text-sm text-slate-600 block">Background</label>
                <input type="color" value={bgColor} onChange={e => setBgColor(e.target.value)} className="w-12 h-10 p-0 border rounded" />
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <button onClick={handleGenerate} className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700">
                Generate
              </button>
              <button onClick={() => { setText(""); setQrUrl(""); }} className="px-4 py-2 bg-slate-200 rounded hover:bg-slate-300">
                Clear
              </button>
              <button onClick={handleCopyUrl} disabled={!qrUrl} className="px-4 py-2 bg-emerald-500 text-white rounded hover:bg-emerald-600 disabled:opacity-50">
                Copy Image URL
              </button>
              <button onClick={() => handleDownload("qr-code.png")} disabled={!qrUrl} className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 disabled:opacity-50">
                Download PNG
              </button>
            </div>
          </div>

          {/* Preview box */}
          <div className="flex flex-col items-center justify-center p-4 border rounded-lg bg-slate-50">
            <div className="mb-2 text-sm text-slate-600">Preview</div>
            <div className="w-full flex items-center justify-center">
              {qrUrl ? (
                <img src={qrUrl} alt="QR preview" style={{ width: size / 1.6, height: size / 1.6 }} className="border rounded" />
              ) : (
                <div className="text-slate-500">No QR yet — enter text and click Generate</div>
              )}
            </div>

            {qrUrl && (
              <div className="mt-3 text-xs text-slate-500 text-center">
                <div>Size: {size}px · ECC: {ecc} · Margin: {margin}</div>
                <div className="mt-2 truncate w-full px-2">{qrUrl}</div>
              </div>
            )}
          </div>
        </div>

        {/* History */}
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">History</h2>
            <div className="flex gap-2">
              <button onClick={() => {
                if (!history.length) return alert("No history to export.");
                const csv = history.map(h => `${h.time},"${h.text.replace(/"/g,'""')}",${h.url}`).join("\n");
                const blob = new Blob([`time,text,url\n${csv}`], { type: "text/csv" });
                const link = document.createElement("a");
                link.href = URL.createObjectURL(blob);
                link.download = "qr_history.csv";
                document.body.appendChild(link);
                link.click();
                link.remove();
                setTimeout(() => URL.revokeObjectURL(link.href), 5000);
              }} className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700">
                Export CSV
              </button>
              <button onClick={clearHistory} className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">
                Clear History
              </button>
            </div>
          </div>

          {history.length === 0 ? (
            <div className="text-slate-500 mt-2">No saved QR codes yet.</div>
          ) : (
            <div className="mt-3 space-y-2">
              {history.map(h => (
                <div key={h.id} className="flex items-center justify-between gap-3 p-2 border rounded">
                  <div className="flex-1">
                    <div className="font-medium truncate">{h.text}</div>
                    <div className="text-xs text-slate-500">{h.time} · {h.size}px · ECC {h.ecc}</div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { setQrUrl(h.url); setText(h.text); setSize(h.size); setEcc(h.ecc); setMargin(h.margin); setFgColor(h.fgColor); setBgColor(h.bgColor); }} className="px-3 py-1 bg-slate-200 rounded hover:bg-slate-300">
                      Load
                    </button>
                    <button onClick={() => { navigator.clipboard?.writeText(h.url).then(()=>alert("Copied URL")) }} className="px-3 py-1 bg-emerald-500 text-white rounded hover:bg-emerald-600">
                      Copy URL
                    </button>
                    <button onClick={() => { handleDownload(`qr-${h.id}.png`); }} className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700">
                      Download
                    </button>
                    <button onClick={() => removeHistoryItem(h.id)} className="px-3 py-1 bg-red-200 rounded hover:bg-red-300">
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 text-sm text-slate-500">
          Note: This generator uses the free <a className="text-indigo-600 underline" href="https://goqr.me/api/" target="_blank" rel="noreferrer">api.qrserver.com (goqr.me)</a> service to create PNG images. For heavy/production use consider self-hosting or a paid service.
        </div>
      </div>
    </div>
  );
}
