import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { requireAuth } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

router.get("/", requireAuth, async (req, res) => {
  try {
    const summaries = await prisma.dailySummary.findMany({ where: { userId: req.session.userId } });
    return res.json({ success: true, data: summaries });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.get("/:id", requireAuth, async (req, res) => {
  try {
    const summary = await prisma.dailySummary.findFirst({
      where: { id: req.params.id, userId: req.session.userId },
    });
    return res.json({ success: true, data: summary });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.post("/", requireAuth, async (req, res) => {
  try {
    const summary = await prisma.dailySummary.create({
      data: { ...req.body, userId: req.session.userId },
    });
    return res.json({ success: true, data: summary });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.put("/:id", requireAuth, async (req, res) => {
  try {
    const summary = await prisma.dailySummary.update({
      where: { id: req.params.id },
      data: req.body,
    });
    return res.json({ success: true, data: summary });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const summary = await prisma.dailySummary.delete({ where: { id: req.params.id } });
    return res.json({ success: true, data: summary });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

export default router;
