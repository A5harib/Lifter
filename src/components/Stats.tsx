"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import {
  TrendingUp,
  Zap,
  Target,
  Search,
  BarChart2,
  Activity,
} from "lucide-react";
import { ImportData } from "./ImportData";

export function Stats() {
  const [selectedExercise, setSelectedExercise] = useState("");
  const exercises = useQuery(api.logs.getExercisesByCategory, { category: "Arm wrestling" }) || [];
  const logs = useQuery(api.logs.getExerciseLogs, {
    exercise: selectedExercise,
  });
  const insights = useQuery(api.insights.getDashboardInsights);

  const chartData = logs?.map((l) => ({
    date: l.date,
    weight: l.weight,
    oneRepMax: Math.round(l.oneRepMax),
  }));

  const armWrestlingData = insights?.armWrestlingExercises
    ? Object.entries(insights.armWrestlingExercises)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 5)
    : [];

  const TOP_COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899"];

  const bestMax = logs ? Math.max(...logs.map((l) => l.oneRepMax)) : 0;

  return (
    <div className="space-y-12 pb-20 animate-in fade-in duration-500">
      {/* Global Intelligence Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-black uppercase tracking-[0.2em] text-gym-text-primary">
          Arm Wrestling Specialization
        </h2>

        <div className="grid grid-cols-2 gap-1 bg-white/5 border border-white/5">
          <div className="bg-gym-bg-card p-6 space-y-4">
            <Activity size={16} className="text-gym-text-secondary" />
            <div>
              <div className="text-4xl font-black font-mono tracking-tighter text-gym-text-primary">
                {insights?.totalArmWrestlingLogs || 0}
              </div>
              <div className="text-[10px] font-bold text-gym-text-secondary tracking-[0.3em] uppercase mt-1">
                AW ARCHIVES
              </div>
            </div>
          </div>
          <div className="bg-gym-bg-card p-6 space-y-4">
            <BarChart2 size={16} className="text-gym-text-secondary" />
            <div>
              <div className="text-4xl font-black font-mono tracking-tighter text-gym-text-primary">
                {armWrestlingData.length}
              </div>
              <div className="text-[10px] font-bold text-gym-text-secondary tracking-[0.3em] uppercase mt-1">
                UNIQUE DRILLS
              </div>
            </div>
          </div>
        </div>

        {armWrestlingData.length > 0 && (
          <div className="bg-gym-bg-card border border-white/5 p-8 space-y-8 h-[350px]">
            <h3 className="text-[10px] font-black tracking-[0.4em] text-gym-text-secondary uppercase">
              Frequency Distribution
            </h3>
            <ResponsiveContainer width="100%" height="70%">
              <BarChart data={armWrestlingData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" hide />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.02)" }}
                  contentStyle={{
                    background: "#111",
                    border: "none",
                    borderRadius: "0",
                  }}
                  itemStyle={{
                    fontSize: "10px",
                    textTransform: "uppercase",
                    fontWeight: "bold",
                  }}
                />
                <Bar dataKey="value" radius={[0, 0, 0, 0]}>
                  {armWrestlingData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={TOP_COLORS[index % TOP_COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-x-4 gap-y-2 max-h-20 overflow-y-auto pr-2 custom-scrollbar">
              {armWrestlingData.map((m, index) => (
                <div key={m.name} className="flex items-center gap-2">
                  <div
                    className="w-1 h-1"
                    style={{
                      backgroundColor: TOP_COLORS[index % TOP_COLORS.length],
                    }}
                  />
                  <span className="text-[8px] font-bold text-gym-text-secondary uppercase tracking-widest">
                    {m.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Drill-down Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-black uppercase tracking-[0.2em] text-gym-text-primary">
          Metric Drill-Down
        </h2>
        <div className="relative group">
          <Target
            size={14}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-gym-text-secondary"
          />
          <select
            className="w-full bg-gym-bg-card border border-white/5 rounded-none outline-none px-12 py-5 text-[10px] font-bold tracking-[0.3em] uppercase appearance-none focus:border-white/20 transition-all text-gym-text-primary"
            value={selectedExercise}
            onChange={(e) => setSelectedExercise(e.target.value)}
          >
            <option value="" className="bg-gym-bg-main">
              Select AW Drill Source...
            </option>
            {exercises.map((ex) => (
              <option key={ex} value={ex} className="bg-gym-bg-main">
                {ex}
              </option>
            ))}
          </select>
        </div>
      </div>

      {selectedExercise && logs && logs.length > 0 ? (
        <div className="space-y-1">
          <div className="grid grid-cols-2 gap-1 bg-white/5 border border-white/5">
            <div className="bg-gym-bg-card p-8 space-y-4">
              <TrendingUp size={16} className="text-gym-text-secondary" />
              <div>
                <div className="text-4xl font-black font-mono tracking-tighter text-gym-text-primary">
                  {Math.round(bestMax)}
                  <span className="text-xs ml-1 text-gym-text-secondary">
                    KG
                  </span>
                </div>
                <div className="text-[10px] font-bold text-gym-text-secondary tracking-[0.3em] uppercase mt-1">
                  PEAK ARCHIVE
                </div>
              </div>
            </div>
            <div className="bg-gym-bg-card p-8 space-y-4">
              <Zap size={16} className="text-gym-text-secondary" />
              <div>
                <div className="text-4xl font-black font-mono tracking-tighter text-gym-text-primary">
                  {logs.length}
                </div>
                <div className="text-[10px] font-bold text-gym-text-secondary tracking-[0.3em] uppercase mt-1">
                  LOGGED UNITS
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gym-bg-card border border-white/5 p-10 space-y-10 h-[400px]">
            <div className="flex justify-between items-center">
              <h3 className="text-[10px] font-black tracking-[0.5em] text-gym-text-secondary uppercase">
                Progress Metric
              </h3>
            </div>

            <ResponsiveContainer width="100%" height="70%">
              <LineChart data={chartData}>
                <CartesianGrid
                  strokeDasharray="0"
                  vertical={false}
                  stroke="rgba(255,255,255,0.05)"
                />
                <XAxis dataKey="date" hide />
                <YAxis hide domain={["auto", "auto"]} />
                <Tooltip
                  cursor={{ stroke: "rgba(255,255,255,0.1)", strokeWidth: 1 }}
                  contentStyle={{
                    background: "#111",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "0",
                  }}
                  itemStyle={{
                    fontSize: "10px",
                    textTransform: "uppercase",
                    fontWeight: "bold",
                    color: "#fff",
                  }}
                />
                <Line
                  type="stepAfter"
                  dataKey="oneRepMax"
                  stroke="#fff"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: "#fff", strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div className="py-32 flex flex-col items-center justify-center space-y-4 border border-white/5 bg-gym-bg-card/30">
          <Search
            size={32}
            strokeWidth={1}
            className="text-gym-text-secondary/20"
          />
          <p className="text-[10px] tracking-[0.3em] uppercase text-gym-text-secondary/30 font-bold italic">
            Initialize AW Drill Source
          </p>
        </div>
      )}
    </div>
  );
}
