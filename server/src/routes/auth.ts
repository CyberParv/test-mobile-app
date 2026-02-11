import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const router = Router();
const prisma = new PrismaClient();

router.post("/register", async (req, res) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password) {
      return res.json({ success: false, error: "Email and password required" });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.json({ success: false, error: "Email already in use" });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        name,
      },
    });

    req.session.userId = user.id;

    return res.json({ success: true, data: { id: user.id, email: user.email, name: user.name } });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.json({ success: false, error: "Email and password required" });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.json({ success: false, error: "Invalid credentials" });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.json({ success: false, error: "Invalid credentials" });
    }

    req.session.userId = user.id;

    return res.json({ success: true, data: { id: user.id, email: user.email, name: user.name } });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.post("/logout", async (req, res) => {
  try {
    req.session.destroy((err) => {
      if (err) {
        return res.json({ success: false, error: "Failed to logout" });
      }
      return res.json({ success: true, data: { message: "Logged out" } });
    });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

router.get("/me", async (req, res) => {
  try {
    if (!req.session || !req.session.userId) {
      return res.json({ success: false, error: "Unauthorized" });
    }
    const user = await prisma.user.findUnique({
      where: { id: req.session.userId },
      select: { id: true, email: true, name: true, avatarUrl: true, timezone: true, preferences: true, biometricEnabled: true },
    });
    return res.json({ success: true, data: user });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

export default router;
