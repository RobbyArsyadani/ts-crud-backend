import { Router } from "express";
import prisma from "../utils/prisma.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";

const router = Router();

// Create Post
router.post("/", authMiddleware, async (req: AuthRequest, res) => {
  const { title, content } = req.body;
  const post = await prisma.post.create({
    data: {
      title,
      content,
      authorId: req.user.id,
    },
  });
  res.json(post);
});

// Read All
router.get("/", async (_, res) => {
  const posts = await prisma.post.findMany({ include: { author: true } });
  res.json(posts);
});

// Update
router.put("/:id", authMiddleware, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);
  const { title, content } = req.body;

  const post = await prisma.post.update({
    where: { id },
    data: { title, content },
  });
  res.json(post);
});

// Delete
router.delete("/:id", authMiddleware, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);

  await prisma.post.delete({ where: { id } });
  res.json({ message: "Post deleted" });
});

export default router;

