import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const createLog = mutation({
  args: {
    date: v.string(),
    exercise: v.string(),
    category: v.string(),
    weight: v.number(),
    weightUnit: v.string(),
    reps: v.number(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthenticated");
    }
    const userId = identity.subject;

    // Epley formula for 1RM: W * (1 + R/30)
    const oneRepMax =
      args.reps === 1 ? args.weight : args.weight * (1 + args.reps / 30);

    return await ctx.db.insert("logs", {
      userId,
      ...args,
      oneRepMax,
      timestamp: Date.now(),
    });
  },
});

export const getLogs = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];
    const userId = identity.subject;

    return await ctx.db
      .query("logs")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .order("desc")
      .collect();
  },
});

export const getExerciseLogs = query({
  args: { exercise: v.string() },
  handler: async (ctx, { exercise }) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];
    const userId = identity.subject;

    const logs = await ctx.db
      .query("logs")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    // Sort by creation time descending to get the absolute latest first
    return logs
      .filter((l) => l.exercise === exercise)
      .sort((a, b) => b._creationTime - a._creationTime);
  },
});

export const updateLog = mutation({
  args: {
    id: v.id("logs"),
    weight: v.number(),
    reps: v.number(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Unauthorized");

    const log = await ctx.db.get(args.id);
    if (!log || log.userId !== identity.subject) throw new Error("Unauthorized");

    const oneRepMax = args.weight * (1 + args.reps / 30);
    await ctx.db.patch(args.id, {
      weight: args.weight,
      reps: args.reps,
      oneRepMax,
    });
  },
});

export const deleteLog = mutation({
  args: { id: v.id("logs") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Unauthorized");

    const log = await ctx.db.get(args.id);
    if (!log || log.userId !== identity.subject) {
      throw new Error("Unauthorized");
    }

    await ctx.db.delete(args.id);
  },
});

export const getCategories = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];
    const userId = identity.subject;

    const logs = await ctx.db
      .query("logs")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    const categories = Array.from(new Set(logs.map((l) => l.category)));
    return categories.sort();
  },
});

export const getExercisesByCategory = query({
  args: { category: v.string() },
  handler: async (ctx, { category }) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];
    const userId = identity.subject;

    const logs = await ctx.db
      .query("logs")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    const exercises = Array.from(new Set(
      logs.filter(l => l.category === category).map((l) => l.exercise)
    ));
    return exercises.sort();
  },
});

export const getAllExercises = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];
    const userId = identity.subject;

    const logs = await ctx.db
      .query("logs")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    const exercises = Array.from(new Set(logs.map((l) => l.exercise)));
    return exercises.sort();
  },
});

export const getLogsByDate = query({
  args: { date: v.string() },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];
    const userId = identity.subject;

    return await ctx.db
      .query("logs")
      .withIndex("by_user_date", (q) =>
        q.eq("userId", userId).eq("date", args.date),
      )
      .collect();
  },
});



export const importLogs = mutation({
  args: {
    logs: v.array(v.any()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Unauthorized");
    const userId = identity.subject;

    for (const item of args.logs) {
      const weight =
        typeof item.Weight === "string"
          ? parseFloat(item.Weight)
          : Number(item.Weight) || 0;
      const reps =
        typeof item.Reps === "string"
          ? parseInt(item.Reps)
          : Number(item.Reps) || 0;
      const oneRepMax = weight * (1 + reps / 30);

      await ctx.db.insert("logs", {
        userId,
        date: item.Date,
        exercise: item.Exercise,
        category: item.Category,
        weight,
        weightUnit: item["Weight Unit"] || "kgs",
        reps,
        oneRepMax,
        timestamp: new Date(item.Date).getTime() || Date.now(),
      });
    }
  },
});
