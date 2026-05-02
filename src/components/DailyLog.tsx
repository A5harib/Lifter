"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { ChevronLeft, ChevronRight, Plus, Trophy, History, Zap, Sparkles, Trash2 } from "lucide-react";

const CAT_COLORS: Record<string, string> = {
  "Chest": "bg-cat-chest",
  "Back": "bg-cat-back",
  "Legs": "bg-cat-legs",
  "Shoulders": "bg-cat-shoulders",
  "Biceps": "bg-cat-arms",
  "Triceps": "bg-cat-arms",
  "Arm wrestling": "bg-cat-arms",
  "Abs": "bg-cat-abs",
  "Cardio": "bg-cat-cardio",
};

export function DailyLog({ onAddClick, onSelect, showConfirm }: { 
  onAddClick: () => void, 
  onSelect: (ex: string) => void,
  showConfirm: (title: string, msg: string, onConfirm: () => void) => void
}) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const logs = useQuery(api.logs.getLogsByDate, { date: selectedDate });
  const insights = useQuery(api.insights.getDashboardInsights);
  const deleteLog = useMutation(api.logs.deleteLog);

  const isToday = selectedDate === new Date().toISOString().split('T')[0];

  const changeDate = (days: number) => {
    const date = new Date(selectedDate);
    date.setDate(date.getDate() + days);
    setSelectedDate(date.toISOString().split('T')[0]);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return {
      day: date.toLocaleDateString(undefined, { weekday: 'short' }).toUpperCase(),
      date: date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }).toUpperCase()
    };
  };

  const handleDelete = async (id: any) => {
    showConfirm(
      "DELETE ARCHIVE", 
      "Are you sure you want to permanently remove this set from your archive?",
      () => { deleteLog({ id }); }
    );
  };

  const groupedLogs = logs?.reduce((acc, log) => {
    if (!acc[log.exercise]) acc[log.exercise] = [];
    acc[log.exercise].push(log);
    return acc;
  }, {} as Record<string, typeof logs>);

  const { day, date } = formatDate(selectedDate);

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      {/* Smart Intelligence Row */}
      {isToday && insights && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-1 bg-white/5 border border-white/5">
            <div className="bg-gym-bg-card p-4 space-y-2">
              <div className="flex items-center gap-2 text-gym-text-secondary">
                <Zap size={12} />
                <span className="text-[8px] font-black uppercase tracking-[0.2em]">CURRENT STREAK</span>
              </div>
              <div className="text-2xl font-black font-mono leading-none">{insights.streak} <span className="text-[10px] text-gym-text-secondary">DAYS</span></div>
            </div>
            <div className="bg-gym-bg-card p-4 space-y-2">
              <div className="flex items-center gap-2 text-gym-text-secondary">
                <Trophy size={12} />
                <span className="text-[8px] font-black uppercase tracking-[0.2em]">WKLY VOLUME</span>
              </div>
              <div className="text-2xl font-black font-mono leading-none">{Math.round(insights.weeklyVolume / 1000)}<span className="text-[10px] text-gym-text-secondary">T</span></div>
            </div>
          </div>

          {insights.lastWeekToday.logs.length > 0 && (
            <div className="bg-gym-bg-card border border-white/5 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <History size={16} className="text-gym-text-secondary" />
                <div>
                  <div className="text-[8px] font-black text-gym-text-secondary tracking-[0.2em] uppercase">LAST WEEK TODAY</div>
                  <div className="text-[10px] font-bold text-gym-text-primary uppercase truncate max-w-[200px]">
                    {insights.lastWeekToday.logs.map(l => l.exercise).join(", ")}
                  </div>
                </div>
              </div>
              <ChevronRight size={14} className="text-gym-text-secondary/20" />
            </div>
          )}
        </div>
      )}

      <div className="flex items-center justify-between border-y border-white/5 py-6">
        <button onClick={() => changeDate(-1)} className="text-gym-text-secondary hover:text-white transition-colors">
          <ChevronLeft size={20} />
        </button>
        <div className="text-center">
          <div className="text-[10px] tracking-[0.5em] text-gym-text-secondary font-bold mb-1">{day}</div>
          <div className="text-xl font-black tracking-[0.2em] text-gym-text-primary">{date}</div>
        </div>
        <button onClick={() => changeDate(1)} className="text-gym-text-secondary hover:text-white transition-colors">
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="space-y-6">
        {groupedLogs && Object.entries(groupedLogs).map(([exercise, dayLogs]) => {
          const category = dayLogs[0].category;
          const catColorClass = CAT_COLORS[category] || "bg-gym-bg-input";
          
          return (
            <div key={exercise} className="bg-gym-bg-card border border-white/5 overflow-hidden">
              <button 
                onClick={() => onSelect(exercise)}
                className="w-full flex justify-between items-center p-5 border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-1 h-4 ${catColorClass}`} />
                  <h3 className="text-sm font-black uppercase tracking-[0.15em] text-gym-text-primary">{exercise}</h3>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[10px] text-gym-text-secondary font-mono tracking-widest">{dayLogs.length} S</span>
                  <ChevronRight size={14} className="text-gym-text-secondary/20" />
                </div>
              </button>

              <div className="divide-y divide-white/[0.02]">
                {dayLogs.map((log, idx) => (
                  <div key={log._id} className="flex items-center justify-between p-5 group hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-center gap-6">
                      <span className="text-[10px] font-mono text-gym-text-secondary/30">{idx + 1}</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-bold tabular-nums text-gym-text-primary">{log.weight}</span>
                        <span className="text-[8px] font-bold text-gym-text-secondary uppercase tracking-widest">KG</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-bold tabular-nums text-gym-text-primary">{log.reps}</span>
                        <span className="text-[8px] font-bold text-gym-text-secondary uppercase tracking-widest">REPS</span>
                      </div>
                      <button 
                        onClick={() => handleDelete(log._id)}
                        className="text-gym-text-secondary/20 hover:text-gym-alert opacity-0 group-hover:opacity-100 transition-all p-1"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {(!logs || logs.length === 0) && (
          <div className="py-24 flex flex-col items-center justify-center space-y-4 border border-white/5 bg-gym-bg-card/30">
            <div className="text-[10px] tracking-[0.4em] uppercase text-gym-text-secondary/40 font-bold italic">No entries for this cycle</div>
          </div>
        )}
      </div>

      <button 
        onClick={onAddClick}
        className="w-full btn-minimal py-6 border-white/10 hover:bg-white hover:text-black transition-all flex items-center justify-center gap-4"
      >
        <Plus size={16} />
        <span>ARCHIVE NEW SET</span>
      </button>
    </div>
  );
}
