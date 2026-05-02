import { v } from "convex/values";
import { query } from "./_generated/server";

export const getDashboardInsights = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;
    const userId = identity.subject;

    const allLogs = await ctx.db
      .query("logs")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .order("desc")
      .collect();

    if (allLogs.length === 0) return null;

    // 1. Calculate streaks
    const uniqueDates = new Set(allLogs.map(l => l.date));
    let streak = 0;
    const today = new Date().toISOString().split('T')[0];
    let checkDate = new Date(today);
    
    while (uniqueDates.has(checkDate.toISOString().split('T')[0])) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    }

    // 2. Arm Wrestling Specific Distribution (Exercises within the category)
    const armWrestlingExercises: Record<string, number> = {};
    const armWrestlingLogs = allLogs.filter(l => l.category === "Arm wrestling");
    armWrestlingLogs.forEach(l => {
      armWrestlingExercises[l.exercise] = (armWrestlingExercises[l.exercise] || 0) + 1;
    });

    // 3. Recommended Arm Wrestling Exercises
    const exerciseLastSeen: Record<string, string> = {};
    armWrestlingLogs.forEach(l => {
      if (!exerciseLastSeen[l.exercise]) {
        exerciseLastSeen[l.exercise] = l.date;
      }
    });

    const tenDaysAgo = new Date();
    tenDaysAgo.setDate(tenDaysAgo.getDate() - 10);
    const tenDaysAgoStr = tenDaysAgo.toISOString().split('T')[0];

    const recommendations = Object.entries(exerciseLastSeen)
      .filter(([_, lastDate]) => lastDate < tenDaysAgoStr)
      .map(([name, lastDate]) => ({ name, lastDate }))
      .slice(0, 3);

    // 4. Last Week Today
    const lastWeekDate = new Date();
    lastWeekDate.setDate(lastWeekDate.getDate() - 7);
    const lastWeekStr = lastWeekDate.toISOString().split('T')[0];
    const lastWeekLogs = allLogs.filter(l => l.date === lastWeekStr);

    // 5. Weekly Volume (All)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const sevenDaysAgoStr = sevenDaysAgo.toISOString().split('T')[0];
    const weeklyVolume = allLogs
      .filter(l => l.date >= sevenDaysAgoStr)
      .reduce((sum, l) => sum + (l.weight * l.reps), 0);

    return {
      streak,
      armWrestlingExercises,
      recommendations,
      lastWeekToday: {
        date: lastWeekStr,
        logs: lastWeekLogs.slice(0, 3),
      },
      weeklyVolume: Math.round(weeklyVolume),
      totalLogs: allLogs.length,
      totalArmWrestlingLogs: armWrestlingLogs.length
    };
  },
});
