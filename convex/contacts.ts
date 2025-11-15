import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const sendMessage = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    subject: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    // Store the contact message in the database
    const messageId = await ctx.db.insert("contacts", {
      name: args.name,
      email: args.email,
      subject: args.subject,
      message: args.message,
      status: "new",
      createdAt: Date.now(),
    });

    return { success: true, messageId };
  },
});

export const getMessages = mutation({
  args: {},
  handler: async (ctx) => {
    // Get all contact messages (for admin use)
    return await ctx.db.query("contacts").order("desc").collect();
  },
});
