import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { requireAuth } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

router.get("/", requireAuth, async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true, name: true, avatarUrl: true, timezone: true, createdAt: true, preferences: true, biometricEnabled: true },
    });
    return res.json({ success: true, data: users });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.get("/:id", requireAuth, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id },
      select: { id: true, email: true, name: true, avatarUrl: true, timezone: true, createdAt: true, preferences: true, biometricEnabled: true },
    });
    return res.json({ success: true, data: user });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const user = await prisma.user.create({ data: req.body });
    return res.json({ success: true, data: user });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.put("/:id", requireAuth, async (req, res) => {
  try {
    const user = await prisma.user.update({ where: { id: req.params.id }, data: req.body });
    return res.json({ success: true, data: user });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const user = await prisma.user.delete({ where: { id: req.params.id } });
    return res.json({ success: true, data: user });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

export default router;
