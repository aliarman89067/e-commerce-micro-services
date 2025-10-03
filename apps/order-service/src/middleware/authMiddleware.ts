import { FastifyReply, FastifyRequest } from "fastify";
import Clerk from "@clerk/fastify";

declare module "fastify" {
  interface FastifyRequest {
    userId: string;
  }
}

export const shouldBeUser = (request: FastifyRequest, reply: FastifyReply) => {
  const { userId } = Clerk.getAuth(request);
  if (!userId) {
    return reply.code(401).send({ message: "You're not logged in" });
  }
  request.userId = userId;
};
