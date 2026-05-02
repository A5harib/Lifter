"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { ArrowLeft, MoreVertical, Plus, Minus, Trash2, ChevronRight } from "lucide-react";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts";

export function ExerciseDetail({ 
  exercise, 
  onBack, 
  category, 
  showAlert, 
  showConfirm 
}: { 
  exercise: string, 
  onBack: () => void, 
  category?: string,
  showAlert: (title: string, msg: string) => void,
  showConfirm: (title: string, msg: string, onConfirm: () => void) => void
}) {
  const [tab, setTab] = useState<"track" | "history" | "graph">("track");
  const [graphMetric, setGraphMetric] = useState<"1rm" | "weight">("1rm");
  const [weight, setWeight] = useState(0.0);
  const [reps, setReps] = useState(0);
  const [loading, setLoading] = useState(false);
  const [defaultsSet, setDefaultsSet] = useState(false);

  const createLog = useMutation(api.logs.createLog);
  const deleteLog = useMutation(api.logs.deleteLog);
  const history = useQuery(api.logs.getExerciseLogs, { exercise });

  const today = new Date().toISOString().split('T')[0];
  const todaysLogs = history?.filter(l => l.date === today) || [];

  useEffect(() => {
    if (history && history.length > 0 && !defaultsSet) {
      setWeight(history[0].weight);
      setReps(history[0].reps);
      setDefaultsSet(true);
    }
  }, [history, defaultsSet]);

  const lastLog = history && history.length > 0 ? history[0] : null;

  const handleSave = async () => {
    setLoading(true);
    try {
      await createLog({
        date: today,
        exercise,
        category: category || lastLog?.category || "Other",
        weight,
        weightUnit: "kgs",
        reps,
      });
    } catch (e) {
      showAlert("ARCHIVE ERROR", "Failed to commit this set to the cloud database. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: any) => {
    showConfirm(
      "DELETE ARCHIVE", 
      "Are you sure you want to permanently remove this set from your archive?",
      () => { deleteLog({ id }); }
    );
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="space-y-6">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="text-gym-text-secondary hover:text-white transition-colors">
              <ArrowLeft size={20} />
            </button>
            <h2 className="text-xl font-black uppercase tracking-[0.2em] text-gym-text-primary leading-none">{exercise}</h2>
          </div>
          <button className="text-gym-text-secondary hover:text-white">
            <MoreVertical size={20} />
          </button>
        </header>

        <div className="flex border-b border-white/5">
          {["TRACK", "HISTORY", "GRAPH"].map((t) => (
            <button 
              key={t}
              onClick={() => setTab(t.toLowerCase() as any)}
              className={`flex-1 py-5 text-[10px] font-black tracking-[0.4em] transition-all duration-300 border-b-2 ${
                tab === t.toLowerCase() 
                  ? 'text-white border-white' 
                  : 'text-gym-text-secondary border-transparent hover:text-white/60'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === "track" && (
        <div className="space-y-12 py-4">
          <div className="space-y-6">
            <div className="flex justify-between items-baseline">
              <label className="text-[10px] font-black text-gym-text-secondary tracking-[0.3em] uppercase">Weight / KG</label>
              <span className="text-[10px] font-mono italic text-gym-text-secondary/30 uppercase">
                PREV ARCHIVE: {lastLog ? lastLog.weight : "--"}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-[1px] bg-white/10 border border-white/10">
              <button 
                className="bg-gym-bg-card hover:bg-white hover:text-black h-20 flex items-center justify-center transition-all" 
                onClick={() => setWeight(w => Math.max(0, parseFloat((w - 2.5).toFixed(1))))}
              >
                <Minus size={18} />
              </button>
              <div className="col-span-2 bg-gym-bg-main relative">
                <input 
                  type="number" 
                  step="0.1"
                  className="w-full h-20 bg-transparent text-center text-4xl font-black font-mono outline-none text-gym-text-primary"
                  value={weight} 
                  onChange={(e) => setWeight(parseFloat(e.target.value))}
                />
              </div>
              <button 
                className="bg-gym-bg-card hover:bg-white hover:text-black h-20 flex items-center justify-center transition-all" 
                onClick={() => setWeight(w => parseFloat((w + 2.5).toFixed(1)))}
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-baseline">
              <label className="text-[10px] font-black text-gym-text-secondary tracking-[0.3em] uppercase">Reps / Count</label>
              <span className="text-[10px] font-mono italic text-gym-text-secondary/30 uppercase">
                PREV ARCHIVE: {lastLog ? lastLog.reps : "--"}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-[1px] bg-white/10 border border-white/10">
              <button 
                className="bg-gym-bg-card hover:bg-white hover:text-black h-20 flex items-center justify-center transition-all" 
                onClick={() => setReps(r => Math.max(1, r - 1))}
              >
                <Minus size={18} />
              </button>
              <div className="col-span-2 bg-gym-bg-main">
                <input 
                  type="number" 
                  className="w-full h-20 bg-transparent text-center text-4xl font-black font-mono outline-none text-gym-text-primary"
                  value={reps} 
                  onChange={(e) => setReps(parseInt(e.target.value))}
                />
              </div>
              <button 
                className="bg-gym-bg-card hover:bg-white hover:text-black h-20 flex items-center justify-center transition-all" 
                onClick={() => setReps(r => r + 1)}
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-4">
            <button 
              className="btn-minimal py-6 bg-white text-black hover:bg-gym-text-primary font-black tracking-[0.3em] text-xs border-none"
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? "ARCHIVING..." : "COMMIT TO ARCHIVE"}
            </button>
          </div>

          {todaysLogs.length > 0 && (
            <div className="space-y-6 pt-8 border-t border-white/5">
              <h3 className="text-[10px] font-black tracking-[0.4em] text-gym-text-secondary uppercase">Today's Archives</h3>
              <div className="space-y-[1px] bg-white/5 border border-white/5">
                {todaysLogs.map((h, idx) => (
                  <div key={h._id} className="flex items-center justify-between p-5 bg-gym-bg-card group hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-center gap-6">
                      <span className="text-[10px] font-mono text-gym-text-secondary/30">{todaysLogs.length - idx}</span>
                      <div className="text-xl font-black tracking-widest">{h.weight}KG <span className="text-xs text-gym-text-secondary mx-2">×</span> {h.reps}</div>
                    </div>
                    <button 
                      onClick={() => handleDelete(h._id)}
                      className="text-gym-text-secondary/20 hover:text-gym-alert opacity-0 group-hover:opacity-100 transition-all p-2"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === "history" && (
        <div className="space-y-[1px] bg-white/5 border border-white/5">
          {history?.map((h) => (
            <div key={h._id} className="flex items-center justify-between p-6 bg-gym-bg-card group hover:bg-white/[0.02] transition-colors">
              <div className="flex items-center gap-6">
                <div className="space-y-1">
                  <div className="text-[9px] font-mono text-gym-text-secondary uppercase tracking-[0.1em]">{h.date}</div>
                  <div className="text-xl font-black tracking-widest">{h.weight}KG <span className="text-xs text-gym-text-secondary mx-2">×</span> {h.reps}</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-[8px] font-black text-gym-text-secondary/40 tracking-[0.3em] uppercase">Est. Max</div>
                  <div className="text-sm font-mono font-bold text-gym-text-primary">{Math.round(h.oneRepMax)}KG</div>
                </div>
                <button 
                  onClick={() => handleDelete(h._id)}
                  className="text-gym-text-secondary/20 hover:text-gym-alert opacity-0 group-hover:opacity-100 transition-all p-2"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
          {(!history || history.length === 0) && (
            <div className="py-24 text-center text-[10px] tracking-[0.4em] uppercase text-gym-text-secondary/20 italic">
              No historical data available
            </div>
          )}
        </div>
      )}

      {tab === "graph" && (
        <div className="space-y-8 animate-in fade-in duration-500">
          <div className="flex gap-1 bg-white/5 p-1">
            {["1RM PROGRESS", "WEIGHT TRACK"].map((m) => (
              <button 
                key={m}
                onClick={() => setGraphMetric(m.startsWith("1RM") ? "1rm" : "weight")}
                className={`flex-1 py-3 text-[8px] font-black tracking-[0.2em] transition-all ${
                  (m.startsWith("1RM") && graphMetric === "1rm") || (!m.startsWith("1RM") && graphMetric === "weight")
                    ? 'bg-white text-black' 
                    : 'text-gym-text-secondary hover:text-white'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="bg-gym-bg-card border border-white/5 p-6 h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history?.slice().reverse().map(h => ({ date: h.date, val: h[graphMetric === '1rm' ? 'oneRepMax' : 'weight'] }))}>
                <CartesianGrid strokeDasharray="0" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" hide />
                <YAxis hide domain={['auto', 'auto']} />
                <Tooltip 
                  contentStyle={{ background: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0' }}
                  itemStyle={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 'bold' }}
                />
                <Line 
                  type="stepAfter" 
                  dataKey="val" 
                  stroke="#fff" 
                  strokeWidth={2} 
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
