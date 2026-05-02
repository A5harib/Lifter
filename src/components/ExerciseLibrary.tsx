"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Search, ChevronRight, ArrowLeft, X, Plus } from "lucide-react";

export function ExerciseLibrary({ onSelect, showAlert }: { 
  onSelect: (exercise: string, category?: string) => void,
  showAlert: (title: string, msg: string) => void
}) {
  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCat, setNewCat] = useState("");

  const categories = useQuery(api.logs.getCategories) || [];
  const exercises = useQuery(api.logs.getExercisesByCategory, selectedCat ? { category: selectedCat } : "skip") || [];

  const items = selectedCat ? exercises : categories;
  const filteredItems = items.filter(i => i.toLowerCase().includes(search.toLowerCase()));

  const handleCreate = () => {
    if (newName && newCat) {
      onSelect(newName, newCat);
    } else {
      showAlert("VALIDATION FAILED", "You must provide both a drill name and a category to initialize a new archive entry.");
    }
  };

  if (isCreating) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex items-center gap-4">
          <button onClick={() => setIsCreating(false)} className="text-gym-text-secondary hover:text-white transition-colors">
            <ArrowLeft size={20} />
          </button>
          <h2 className="text-xl font-black uppercase tracking-[0.2em] text-gym-text-primary leading-none">Initialize New Drill</h2>
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <label className="text-[10px] font-black text-gym-text-secondary tracking-[0.3em] uppercase">Drill Name</label>
            <input 
              placeholder="E.G. HIGH PRONATION" 
              value={newName}
              onChange={(e) => setNewName(e.target.value.toUpperCase())}
              className="w-full bg-gym-bg-card border border-white/5 outline-none px-6 py-5 text-[10px] font-bold tracking-[0.3em] uppercase focus:border-white/20"
            />
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black text-gym-text-secondary tracking-[0.3em] uppercase">Category</label>
            <select 
              value={newCat}
              onChange={(e) => setNewCat(e.target.value)}
              className="w-full bg-gym-bg-card border border-white/5 outline-none px-6 py-5 text-[10px] font-bold tracking-[0.3em] uppercase appearance-none focus:border-white/20 text-gym-text-primary"
            >
              <option value="">SELECT CATEGORY...</option>
              {categories.map(c => <option key={c} value={c}>{c.toUpperCase()}</option>)}
              <option value="Arm wrestling">ARM WRESTLING</option>
              <option value="Chest">CHEST</option>
              <option value="Back">BACK</option>
              <option value="Legs">LEGS</option>
              <option value="Shoulders">SHOULDERS</option>
            </select>
            <div className="text-[8px] text-gym-text-secondary/40 font-bold uppercase mt-1 italic italic">Pick an existing category or enter a new one if needed via a log entry</div>
          </div>

          <button 
            onClick={handleCreate}
            className="w-full btn-minimal py-6 bg-white text-black hover:bg-gym-text-primary border-none text-xs font-black"
          >
            CONFIRM & OPEN LOG
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {selectedCat && (
              <button onClick={() => setSelectedCat(null)} className="text-gym-text-secondary hover:text-white transition-colors">
                <ArrowLeft size={20} />
              </button>
            )}
            <h2 className="text-xl font-black uppercase tracking-[0.2em] text-gym-text-primary leading-none">
              {selectedCat || "Exercise Index"}
            </h2>
          </div>
          <button 
            onClick={() => setIsCreating(true)}
            className="text-gym-text-secondary hover:text-white flex items-center gap-2 border border-white/5 px-4 py-2 text-[8px] font-black tracking-widest uppercase"
          >
            <Plus size={12} />
            <span>New</span>
          </button>
        </div>

        <div className="relative group">
          <Search size={14} className="absolute left-5 top-1/2 -translate-y-1/2 text-gym-text-secondary group-focus-within:text-white transition-colors" />
          <input 
            placeholder="FILTER..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-gym-bg-card border border-white/5 outline-none px-12 py-5 text-[10px] font-bold tracking-[0.3em] uppercase transition-all focus:border-white/20 focus:bg-gym-bg-input"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-5 top-1/2 -translate-y-1/2 text-gym-text-secondary hover:text-white">
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="border border-white/5 bg-gym-bg-card divide-y divide-white/[0.02]">
        {filteredItems.map((item) => (
          <button 
            key={item} 
            onClick={() => selectedCat ? onSelect(item, selectedCat) : setSelectedCat(item)}
            className="w-full p-6 flex justify-between items-center group transition-all hover:bg-white/[0.02]"
          >
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-gym-text-primary">{item}</span>
            <ChevronRight size={16} className="text-gym-text-secondary group-hover:text-white group-hover:translate-x-1 transition-all" />
          </button>
        ))}
        {filteredItems.length === 0 && (
          <div className="py-20 text-center text-[10px] tracking-[0.4em] uppercase text-gym-text-secondary/20 italic">
            No matches in index
          </div>
        )}
      </div>
    </div>
  );
}
