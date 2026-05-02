"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Trash2, Calendar as CalendarIcon, ChevronRight } from "lucide-react";

export function History() {
  const logs = useQuery(api.logs.getLogs);
  const deleteLog = useMutation(api.logs.deleteLog);

  if (!logs) return <div className="animate-pulse">Loading history...</div>;

  // Group logs by date
  const groupedLogs = logs.reduce((acc, log) => {
    if (!acc[log.date]) acc[log.date] = [];
    acc[log.date].push(log);
    return acc;
  }, {} as Record<string, typeof logs>);

  const handleDelete = async (id: any) => {
    if (confirm("Are you sure you want to delete this log?")) {
      await deleteLog({ id });
    }
  };

  return (
    <div className="animate-fade-in">
      <h1 style={{ fontSize: '32px', marginBottom: '24px' }}>Workout History</h1>

      {Object.entries(groupedLogs).map(([date, dayLogs]) => (
        <div key={date} style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'rgba(255,255,255,0.6)' }}>
            <CalendarIcon size={16} />
            <h3 style={{ fontSize: '16px' }}>{new Date(date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {dayLogs.map((log) => (
              <div key={log._id} className="glass-card" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: '600', marginBottom: '4px' }}>{log.exercise}</div>
                  <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
                    {log.weight} {log.weightUnit} × {log.reps} reps
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>1RM</div>
                    <div style={{ fontWeight: 'bold' }}>{Math.round(log.oneRepMax)} <span style={{ fontSize: '10px' }}>kg</span></div>
                  </div>
                  <button 
                    onClick={() => handleDelete(log._id)}
                    style={{ background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.2)', cursor: 'pointer', padding: '8px' }}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {logs.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'rgba(255,255,255,0.3)' }}>
          No logs found. Start by adding your first lift!
        </div>
      )}
    </div>
  );
}
