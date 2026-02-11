import express from "express";
import cors from "cors";
import session from "express-session";
import dotenv from "dotenv";
import authRoutes from "./routes/auth";
import usersRoutes from "./routes/users";
import workoutsRoutes from "./routes/workouts";
import dailySummariesRoutes from "./routes/dailySummaries";
import devicesRoutes from "./routes/devices";
import authTokensRoutes from "./routes/authTokens";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "change_me",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
    },
  })
);

app.get("/api/health", async (req, res) => {
  try {
    return res.json({
      success: true,
      data: { status: "ok", version: "1.0.0" },
    });
  } catch (error: any) {
    return res.json({ success: false, error: error.message });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/workouts", workoutsRoutes);
app.use("/api/daily-summaries", dailySummariesRoutes);
app.use("/api/devices", devicesRoutes);
app.use("/api/auth-tokens", authTokensRoutes);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
