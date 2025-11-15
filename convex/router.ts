import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { api } from "./_generated/api";

const http = httpRouter();

// Contact form submission endpoint
http.route({
  path: "/api/contact",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    try {
      const body = await request.json();
      
      // Validate required fields
      if (!body.name || !body.email || !body.subject || !body.message) {
        return new Response(
          JSON.stringify({ error: "Missing required fields" }),
          { 
            status: 400,
            headers: { "Content-Type": "application/json" }
          }
        );
      }

      // Save to database using the mutation
      const result = await ctx.runMutation(api.contacts.sendMessage, {
        name: body.name,
        email: body.email,
        subject: body.subject,
        message: body.message,
      });

      return new Response(
        JSON.stringify({ 
          success: true, 
          message: "Message sent successfully!",
          messageId: result.messageId 
        }),
        { 
          status: 200,
          headers: { "Content-Type": "application/json" }
        }
      );
    } catch (error) {
      console.error("Contact form error:", error);
      return new Response(
        JSON.stringify({ error: "Internal server error" }),
        { 
          status: 500,
          headers: { "Content-Type": "application/json" }
        }
      );
    }
  }),
});

export default http;
