import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { requireAuth } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

router.get("/", requireAuth, async (req, res) => {
  try {
    const tokens = await prisma.authToken.findMany({ where: { userId: req.session.userId } });
    return res.json({ success: true, data: tokens });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.get("/:token", requireAuth, async (req, res) => {
  try {
    const token = await prisma.authToken.findFirst({
      where: { token: req.params.token, userId: req.session.userId },
    });
    return res.json({ success: true, data: token });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.post("/", requireAuth, async (req, res) => {
  try {
    const token = await prisma.authToken.create({
      data: { ...req.body, userId: req.session.userId },
    });
    return res.json({ success: true, data: token });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.put("/:token", requireAuth, async (req, res) => {
  try {
    const token = await prisma.authToken.update({
      where: { token: req.params.token },
      data: req.body,
    });
    return res.json({ success: true, data: token });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.delete("/:token", requireAuth, async (req, res) => {
  try {
    const token = await prisma.authToken.delete({ where: { token: req.params.token } });
    return res.json({ success: true, data: token });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

export default router;
