import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { requireAuth } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

router.get("/", requireAuth, async (req, res) => {
  try {
    const workouts = await prisma.workout.findMany({ where: { userId: req.session.userId } });
    return res.json({ success: true, data: workouts });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.get("/:id", requireAuth, async (req, res) => {
  try {
    const workout = await prisma.workout.findFirst({
      where: { id: req.params.id, userId: req.session.userId },
    });
    return res.json({ success: true, data: workout });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.post("/", requireAuth, async (req, res) => {
  try {
    const workout = await prisma.workout.create({
      data: { ...req.body, userId: req.session.userId },
    });
    return res.json({ success: true, data: workout });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.put("/:id", requireAuth, async (req, res) => {
  try {
    const workout = await prisma.workout.update({
      where: { id: req.params.id },
      data: req.body,
    });
    return res.json({ success: true, data: workout });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const workout = await prisma.workout.delete({ where: { id: req.params.id } });
    return res.json({ success: true, data: workout });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

export default router;
