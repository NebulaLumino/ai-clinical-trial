'use client';
import { useState } from "react";
export default function Home() {
  const [disease_indication, setDiseaseIndication] = useState("");
  const [target_population, setTargetPopulation] = useState("");
  const [phase, setPhase] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const accentColor = "hsl(340, 55%, 55%)";
  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ disease_indication, target_population, phase }) });
      const data = await res.json();
      setOutput(data.result || data.error || "No response");
    } catch (e: any) { setOutput("Error: " + e.message); }
    setLoading(false);
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">AI Clinical Trial Designer</h1>
          <p className="text-gray-400 mb-8">Design clinical trial protocols with endpoints, inclusion criteria, and statistical plans.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Disease / Indication</label>
              <input value={disease_indication} onChange={e => setDiseaseIndication(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-rose-400" placeholder="e.g., Non-small cell lung cancer (NSCLC), Type 2 Diabetes, Major Depressive Disorder" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Target Patient Population</label>
              <textarea value={target_population} onChange={e => setTargetPopulation(e.target.value)} rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-rose-400 resize-none" placeholder="e.g., Adults 18-65, ECOG 0-1, failed 2 prior lines, EGFR mutated..." />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Trial Phase</label>
              <select value={phase} onChange={e => setPhase(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-rose-400">
                <option value="">Select phase...</option>
                <option value="Phase I">Phase I — Safety and dosing (20-100 subjects)</option>
                <option value="Phase II">Phase II — Efficacy and side effects (100-500 subjects)</option>
                <option value="Phase III">Phase III — Confirmatory vs standard of care (1000-5000 subjects)</option>
                <option value="Phase IV">Phase IV — Post-marketing surveillance</option>
                <option value="Seamless I/II">Seamless I/II — Adaptive design</option>
              </select>
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-opacity disabled:opacity-50" style={{ backgroundColor: accentColor }}>
              {loading ? "Designing Trial..." : "Design Clinical Trial"}
            </button>
          </form>
          {output && <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg"><pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre></div>}
        </div>
      </div>
    </div>
  );
}