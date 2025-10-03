import "dotenv/config";
import Fastify from "fastify";
import Clerk from "@clerk/fastify";
import { shouldBeUser } from "./middleware/authMiddleware.js";
import cors from "@fastify/cors";

const fastify = Fastify();
fastify.register(Clerk.clerkPlugin);
fastify.register(cors, {
  origin: ["http://localhost:3002", "http://localhost:3003"],
});
fastify.get("/health", (request, reply) => {
  return reply.status(200).send({
    uptime: process.uptime(),
    timestamp: Date.now(),
  });
});

fastify.get("/test", { preHandler: shouldBeUser }, async (request, reply) => {
  console.log(request.userId);
  return reply.code(200).send({
    message: "Order service is authenticated",
    userId: request.userId,
  });
});

// Start server
const start = async () => {
  try {
    await fastify.listen({ port: 8001 });
    console.log("Order service running on port 8001");
  } catch (error) {
    fastify.log.error(error);
    process.exit();
  }
};
start();
