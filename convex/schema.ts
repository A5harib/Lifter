import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  logs: defineTable({
    userId: v.string(),
    date: v.string(), // YYYY-MM-DD
    exercise: v.string(),
    category: v.string(),
    weight: v.number(),
    weightUnit: v.string(),
    reps: v.number(),
    oneRepMax: v.number(),
    timestamp: v.number(),
  }).index("by_user", ["userId"])
    .index("by_user_exercise", ["userId", "exercise"])
    .index("by_user_date", ["userId", "date"]),
  
  users: defineTable({
    userId: v.string(), // Clerk's subject
    email: v.string(),
    name: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    tokenIdentifier: v.string(),
  }).index("by_token", ["tokenIdentifier"])
    .index("by_userId", ["userId"]),

  userSettings: defineTable({
    userId: v.string(),
    preferredUnit: v.string(),
  }).index("by_user", ["userId"]),
});
