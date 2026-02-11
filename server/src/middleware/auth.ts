import { Request, Response, NextFunction } from "express";

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.session || !req.session.userId) {
      return res.json({ success: false, error: "Unauthorized" });
    }
    return next();
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
};
