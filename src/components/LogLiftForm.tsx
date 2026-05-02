"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Plus, Target, Dumbbell } from "lucide-react";

export function LogLiftForm() {
  const [exercise, setExercise] = useState("");
  const [category, setCategory] = useState("");
  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");
  const [loading, setLoading] = useState(false);

  const createLog = useMutation(api.logs.createLog);
  const existingExercises = useQuery(api.logs.getAllExercises) || [];
  const existingCategories = useQuery(api.logs.getCategories) || [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!exercise || !weight || !reps || !category) return;

    setLoading(true);
    try {
      await createLog({
        date: new Date().toISOString().split('T')[0],
        exercise,
        category,
        weight: parseFloat(weight),
        weightUnit: "kgs",
        reps: parseInt(reps),
      });
      setWeight("");
      setReps("");
    } catch (e) {
      console.error("Archive Failed", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 max-w-md mx-auto">
      <div className="space-y-4">
        <h2 className="text-xl font-black uppercase tracking-[0.2em] text-gym-text-primary">Manual Archive Entry</h2>
        <p className="text-[10px] font-bold text-gym-text-secondary tracking-[0.2em] uppercase italic">Bypassing index flow for rapid logging</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-6">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-gym-text-secondary tracking-[0.3em] uppercase">Drill Name</label>
            <div className="relative">
              <input 
                list="exercises-list"
                placeholder="E.G. REVERSE CURLS" 
                value={exercise}
                onChange={(e) => setExercise(e.target.value.toUpperCase())}
                className="w-full bg-gym-bg-card border border-white/5 outline-none px-6 py-5 text-[10px] font-bold tracking-[0.3em] uppercase focus:border-white/20 transition-all"
              />
              <datalist id="exercises-list">
                {existingExercises.map(ex => <option key={ex} value={ex} />)}
              </datalist>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-gym-text-secondary tracking-[0.3em] uppercase">Category</label>
            <div className="relative">
              <input 
                list="categories-list"
                placeholder="E.G. ARM WRESTLING" 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-gym-bg-card border border-white/5 outline-none px-6 py-5 text-[10px] font-bold tracking-[0.3em] uppercase focus:border-white/20 transition-all"
              />
              <datalist id="categories-list">
                {existingCategories.map(cat => <option key={cat} value={cat} />)}
              </datalist>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[1px] bg-white/5 border border-white/5">
            <div className="bg-gym-bg-card p-6 space-y-3">
              <label className="text-[9px] font-black text-gym-text-secondary tracking-[0.2em] uppercase">Weight (KG)</label>
              <input 
                type="number"
                step="0.5"
                placeholder="0.0"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full bg-transparent text-2xl font-black font-mono outline-none text-gym-text-primary placeholder:text-white/5"
              />
            </div>
            <div className="bg-gym-bg-card p-6 space-y-3">
              <label className="text-[9px] font-black text-gym-text-secondary tracking-[0.2em] uppercase">Reps</label>
              <input 
                type="number"
                placeholder="0"
                value={reps}
                onChange={(e) => setReps(e.target.value)}
                className="w-full bg-transparent text-2xl font-black font-mono outline-none text-gym-text-primary placeholder:text-white/5"
              />
            </div>
          </div>
        </div>

        <button 
          type="submit"
          disabled={loading}
          className="w-full btn-minimal py-6 bg-white text-black hover:bg-gym-text-primary border-none text-xs font-black transition-all flex items-center justify-center gap-4"
        >
          {loading ? "ARCHIVING..." : (
            <>
              <Plus size={16} />
              <span>COMMIT TO ARCHIVE</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
