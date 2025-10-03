import express from "express";
import cors from "cors";
import { clerkMiddleware, getAuth } from "@clerk/express";
import "dotenv/config";
import { shouldBeUser } from "./middlware/authMiddleware.js";

const app = express();
app.use(
  cors({
    origin: ["http://localhost:3002", "http://localhost:3003"],
  })
);
app.use(express.json());
app.use(clerkMiddleware());

app.get("/health", (req, res) => {
  return res.status(200).json({
    uptime: process.uptime(),
    timestamp: Date.now(),
  });
});

app.get("/test", shouldBeUser, (req, res) => {
  console.log(req.userId);
  res
    .status(200)
    .json({ message: "Product service authenticated.", userId: req.userId });
});

app.listen(8000, () => {
  console.log("Product service is running on port 8000");
});
