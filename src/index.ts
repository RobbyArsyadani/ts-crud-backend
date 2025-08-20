import express from "express";
import authRoutes from "./routes/auth.js";
import postRoutes from "./routes/post.js";
import helmet from "helmet";

const app = express();
app.use(helmet());
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/posts", postRoutes);

app.get("/", (_, res) => res.send("CRUD API with TypeScript + Prisma + MySQL"));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

