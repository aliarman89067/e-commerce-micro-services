import { getAuth } from "@clerk/express";
import { NextFunction, Request, Response } from "express";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export const shouldBeUser = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization;
  const auth = getAuth(req);
  const userId = auth.userId;
  console.log(userId);
  if (!userId) {
    res.status(401).json({ message: "You're not authenticated." });
    return;
  }
  req.userId = userId;
  next();
};
