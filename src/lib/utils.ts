export interface Log {
  _id: string;
  date: string;
  exercise: string;
  category: string;
  weight: number;
  weightUnit: string;
  reps: number;
  oneRepMax: number;
  timestamp: number;
}

export function calculateStats(logs: Log[]) {
  if (logs.length === 0) return null;

  const totalVolume = logs.reduce((acc, log) => acc + log.weight * log.reps, 0);
  const totalReps = logs.reduce((acc, log) => acc + log.reps, 0);
  const workoutDays = new Set(logs.map(log => log.date)).size;

  // Best 1RM per exercise
  const best1RM: Record<string, number> = {};
  logs.forEach(log => {
    if (!best1RM[log.exercise] || log.oneRepMax > best1RM[log.exercise]) {
      best1RM[log.exercise] = log.oneRepMax;
    }
  });

  return {
    totalVolume,
    totalReps,
    workoutDays,
    best1RM,
  };
}
