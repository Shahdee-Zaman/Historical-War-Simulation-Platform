import React, { useState, type ChangeEvent, type FormEvent } from 'react';
import axios from 'axios';


interface LoadingState {
  search: boolean;
  analysis: boolean;
  battle: boolean;
}

export const Oracle: React.FC = () => {
  // Empires Data State
  const [empires, setEmpires] = useState<any[]>([]);

  // Vector Search State
  const [query, setQuery] = useState<string>('');
  const [k, setK] = useState<number>(5);
  const [searchResult, setSearchResult] = useState<string | null>(null);

  // Analysis State
  const [empireId, setEmpireId] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<string>('');

  // Battle Sim State
  const [firstEmpire, setFirstEmpire] = useState<string>('');
  const [secondEmpire, setSecondEmpire] = useState<string>('');
  const [battleResult, setBattleResult] = useState<string>('');

  const [loading, setLoading] = useState<LoadingState>({ 
    search: false, 
    analysis: false, 
    battle: false 
  });

  // Fetch empires on mount
  React.useEffect(() => {
    const fetchEmpires = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:8000/empires/');
        const empiresArray = Object.entries(res.data).map(([id, data]: [string, any]) => ({
          id: Number(id),
          ...data
        }));
        setEmpires(empiresArray);
      } catch (err) {
        console.error('Failed to fetch empires:', err);
      }
    };
    fetchEmpires();
  }, []);

  const handleSearch = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(prev => ({ ...prev, search: true }));
    try {
      const res = await axios.post(`http://127.0.0.1:8000/vector/search`, { query, k: Number(k) });
      setSearchResult(JSON.stringify(res.data, null, 2));
    } catch (err) {
      setSearchResult("Search failed.");
    } finally {
      setLoading(prev => ({ ...prev, search: false }));
    }
  };

  const handleAnalysis = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(prev => ({ ...prev, analysis: true }));
    try {
      const res = await axios.post(`http://127.0.0.1:8000/empires/empire-analysis`, { empire_id: Number(empireId) });
      setAnalysisResult(res.data);
    } catch (err: any) {
      setAnalysisResult(err.response?.data?.detail || "Analysis failed.");
    } finally {
      setLoading(prev => ({ ...prev, analysis: false }));
    }
  };

  const handleBattle = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(prev => ({ ...prev, battle: true }));
    try {
      const res = await axios.post(`http://127.0.0.1:8000/empires/battle_sim`, { 
        first_empire: Number(firstEmpire), 
        second_empire: Number(secondEmpire) 
      });
      setBattleResult(res.data);
    } catch (err: any) {
      setBattleResult(err.response?.data?.detail || "Battle simulation failed.");
    } finally {
      setLoading(prev => ({ ...prev, battle: false }));
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 p-6 font-sans">
      <h1 className="text-3xl font-bold text-center text-white mb-10">Empire Oracle</h1>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[500px_1fr] gap-8">
        
        {/* Empires Table - Left Side */}
        <section className="bg-[#1e293b] p-6 rounded-lg border border-slate-700 h-fit">
          <div className="mb-4 text-yellow-300 font-bold text-lg">Empires Database</div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-600">
                  <th className="text-left p-2 text-slate-400">ID</th>
                  <th className="text-left p-2 text-slate-400">Name</th>
                  <th className="text-right p-2 text-slate-400">Years</th>
                  <th className="text-right p-2 text-slate-400">Army</th>
                  <th className="text-right p-2 text-slate-400">Str</th>
                  <th className="text-right p-2 text-slate-400">Naval</th>
                  <th className="text-right p-2 text-slate-400">W/L</th>
                </tr>
              </thead>
              <tbody>
                {empires.map((empire) => (
                  <tr key={empire.id} className="border-b border-slate-700/70 hover:bg-[#0f172a] transition-colors">
                    <td className="p-2 text-amber-300">{empire.id}</td>
                    <td className="p-2 font-medium">{empire.name}</td>
                    <td className="p-2 text-right">{empire.years_lasted}</td>
                    <td className="p-2 text-right">{empire.military_size}</td>
                    <td className="p-2 text-right">{empire.military_strength}</td>
                    <td className="p-2 text-right">{empire.naval_strength}</td>
                    <td className="p-2 text-right text-xs">
                      <span className="">{empire.battles_won}</span>/
                      <span className="">{empire.battles_lost}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right Side - Existing Sections */}
        <div className="space-y-8">
          
          {/* Vector Search */}
          <section className="bg-[#1e293b] p-6 rounded-lg border border-slate-700">
            <div className="mb-4 text-blue-400 font-bold text-lg">Vector Search</div>
            <form onSubmit={handleSearch} className="flex flex-wrap gap-3">
              <textarea 
              placeholder="Query..." 
              className="flex-1 bg-[#0f172a] border border-slate-600 p-2 rounded outline-none focus:border-blue-500 text-white resize-none min-h-[42px]"
              style={{ fieldSizing: 'content' } as React.CSSProperties}
              value={query}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setQuery(e.target.value)}
              required
              />
              <input 
                type="number" 
                placeholder="k" 
                className="w-20 bg-[#0f172a] border border-slate-600 p-2 rounded outline-none text-white"
                value={k}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setK(Number(e.target.value))}
              />
              <button 
                type="submit"
                disabled={loading.search}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition-colors disabled:opacity-50"
              >
                {loading.search ? 'Searching...' : 'Search'}
              </button>
            </form>
              {searchResult && (
              <pre className="mt-4 p-3 bg-[#0f172a] rounded text-sm md:text-base whitespace-pre-wrap overflow-auto max-h-96 border border-slate-800 text-blue-300">
                  {searchResult}
              </pre>
              )}
          </section>

          {/* Empire Analysis */}
          <section className="bg-[#1e293b] p-6 rounded-lg border border-slate-700">
            <div className="mb-4 text-emerald-400 font-bold text-lg">Empire Critic</div>
            <form onSubmit={handleAnalysis} className="flex gap-3">
              <input 
                type="number" 
                placeholder="Empire ID" 
                className="flex-1 bg-[#0f172a] border border-slate-600 p-2 rounded outline-none focus:border-emerald-500 text-white"
                value={empireId}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setEmpireId(e.target.value)}
                required
              />
              <button 
                type="submit"
                disabled={loading.analysis}
                className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded transition-colors disabled:opacity-50"
              >
                {loading.analysis ? 'Analyzing...' : 'Analyze'}
              </button>
            </form>
            {analysisResult && (
              <div className="mt-4 p-4 bg-[#0f172a] rounded border border-emerald-900/30 text-emerald-100 text-sm italic">
                "{analysisResult}"
              </div>
            )}
          </section>

          {/* Battle Sim */}
          <section className="bg-[#1e293b] p-6 rounded-lg border border-slate-700">
            <div className="mb-4 text-red-400 font-bold text-lg">Battle Simulator</div>
            <form onSubmit={handleBattle} className="space-y-3">
              <div className="flex gap-3">
                <input 
                  type="number" 
                  placeholder="ID 1" 
                  className="w-1/2 bg-[#0f172a] border border-slate-600 p-2 rounded outline-none focus:border-red-500 text-white"
                  value={firstEmpire}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setFirstEmpire(e.target.value)}
                  required
                />
                <input 
                  type="number" 
                  placeholder="ID 2" 
                  className="w-1/2 bg-[#0f172a] border border-slate-600 p-2 rounded outline-none focus:border-red-500 text-white"
                  value={secondEmpire}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setSecondEmpire(e.target.value)}
                  required
                />
              </div>
              <button 
                type="submit"
                disabled={loading.battle}
                className="w-full bg-red-600 hover:bg-red-700 py-2 rounded transition-colors font-bold disabled:opacity-50"
              >
                {loading.battle ? 'Simulating...' : 'Start Simulation'}
              </button>
            </form>
            {battleResult && (
              <div className="mt-4 p-4 bg-[#0f172a] rounded border border-red-900/30 text-slate-300 text-sm whitespace-pre-wrap leading-relaxed">
                {battleResult}
              </div>
            )}
          </section>

        </div>
      </div>
    </div>
  );
};