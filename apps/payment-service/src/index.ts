import "dotenv/config";
import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { clerkMiddleware, getAuth } from "@hono/clerk-auth";
import { shouldBeUser } from "../middleware/authMiddleware.js";

const app = new Hono();
app.use("*", clerkMiddleware());

app.get("/health", (c) => {
  return c.json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: Date.now(),
  });
});

app.get("/test", shouldBeUser, async (c) => {
  console.log(c.get("userId"));
  return c.json({
    status: 200,
    message: "payment service authenticated",
    userId: c.get("userId"),
  });
});

const start = async () => {
  try {
    serve(
      {
        fetch: app.fetch,
        port: 8002,
      },
      () => {
        console.log(`Payment server is running on port 8002`);
      }
    );
  } catch (error) {
    console.log(error);
    process.exit();
  }
};
start();
