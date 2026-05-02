"use client";

import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { calculateStats } from "@/lib/utils";
import { Trophy, Activity, Calendar, Dumbbell } from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts";

export function Dashboard() {
  const logs = useQuery(api.logs.getLogs);
  const stats = logs ? calculateStats(logs as any) : null;

  if (!logs) return <div className="animate-pulse">Loading dashboard...</div>;

  // Prepare chart data (volume per date)
  const chartData = logs.slice(0, 20).reverse().map(l => ({
    date: l.date,
    volume: l.weight * l.reps,
    name: l.exercise
  }));

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Welcome Back</h1>
        <p style={{ color: 'rgba(255,255,255,0.6)' }}>Your fitness journey at a glance.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
        <div className="glass-card">
          <Calendar size={20} color="#3b82f6" style={{ marginBottom: '12px' }} />
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats?.workoutDays || 0}</div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>Total Workouts</div>
        </div>
        <div className="glass-card">
          <Activity size={20} color="#10b981" style={{ marginBottom: '12px' }} />
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{Math.round((stats?.totalVolume || 0) / 1000)}k</div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>Total KGs Lifted</div>
        </div>
      </div>

      <div className="glass-card" style={{ marginBottom: '32px' }}>
        <h3 style={{ marginBottom: '16px' }}>Last Lift</h3>
        {logs[0] ? (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '18px' }}>{logs[0].exercise}</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>
                {logs[0].weight} {logs[0].weightUnit} × {logs[0].reps}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>{logs[0].date}</div>
              <div style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{Math.round(logs[0].oneRepMax)} kg Max</div>
            </div>
          </div>
        ) : (
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '14px' }}>No lifts logged yet.</div>
        )}
      </div>

      <div className="glass-card" style={{ marginBottom: '32px', height: '300px' }}>
        <h3 style={{ marginBottom: '20px' }}>Volume Progress</h3>
        <ResponsiveContainer width="100%" height="80%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="date" 
              hide 
            />
            <Tooltip 
              contentStyle={{ background: '#1a1a20', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
              itemStyle={{ color: '#fff' }}
            />
            <Area 
              type="monotone" 
              dataKey="volume" 
              stroke="#3b82f6" 
              fillOpacity={1} 
              fill="url(#colorVolume)" 
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <h3 style={{ marginBottom: '16px' }}>Personal Bests</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {stats && Object.entries(stats.best1RM).slice(0, 4).map(([exercise, max]) => (
          <div key={exercise} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Trophy size={18} color="#facc15" />
              <span>{exercise}</span>
            </div>
            <div style={{ fontWeight: 'bold', fontSize: '18px' }}>
              {Math.round(max)} <span style={{ fontSize: '12px', fontWeight: 'normal', color: 'rgba(255,255,255,0.5)' }}>kg 1RM</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
