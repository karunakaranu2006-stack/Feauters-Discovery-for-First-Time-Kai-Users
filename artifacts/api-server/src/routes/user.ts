import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { getUserFromRequest } from "./auth";

const router: IRouter = Router();

// Calculate streak milestone and bonus
function calcRewards(streak: number, points: number) {
  const nextMilestone = Math.ceil(streak / 10) * 10 || 10;
  const progressPercent = ((streak % 10) / 10) * 100;
  const bonusEarned = streak > 0 && streak % 10 === 0;
  const bonusType = bonusEarned ? (streak % 20 === 0 ? "file_uploads" : "searches") : null;

  return {
    loginStreak: streak,
    rewardPoints: points,
    streakMilestone: Math.floor(streak / 10) * 10,
    bonusEarned,
    bonusType,
    nextMilestone,
    progressPercent: Math.min(progressPercent, 100),
  };
}

// POST /api/user/login-streak
router.post("/login-streak", async (req, res) => {
  const user = await getUserFromRequest(req);
  if (!user) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let newStreak = user.loginStreak;
  let newPoints = user.rewardPoints;

  if (user.lastLoginDate) {
    const lastLogin = new Date(user.lastLoginDate);
    lastLogin.setHours(0, 0, 0, 0);

    const dayDiff = Math.round((today.getTime() - lastLogin.getTime()) / (1000 * 60 * 60 * 24));

    if (dayDiff === 0) {
      // Already logged in today — don't change streak
      return res.json(calcRewards(newStreak, newPoints));
    } else if (dayDiff === 1) {
      // Consecutive day — increment
      newStreak += 1;
    } else {
      // Gap — reset streak
      newStreak = 1;
    }
  } else {
    // First ever login
    newStreak = 1;
  }

  // Award points for consecutive login
  newPoints += 10;

  // Bonus milestone reward
  if (newStreak % 10 === 0) {
    newPoints += 50;
  }

  await db
    .update(usersTable)
    .set({
      loginStreak: newStreak,
      lastLoginDate: new Date(),
      rewardPoints: newPoints,
    })
    .where(eq(usersTable.id, user.id));

  return res.json(calcRewards(newStreak, newPoints));
});

// GET /api/user/rewards
router.get("/rewards", async (req, res) => {
  const user = await getUserFromRequest(req);
  if (!user) {
    return res.status(401).json({ error: "Not authenticated" });
  }
  return res.json(calcRewards(user.loginStreak, user.rewardPoints));
});

// GET /api/user/profile
router.get("/profile", async (req, res) => {
  const user = await getUserFromRequest(req);
  if (!user) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  return res.json({
    id: user.id,
    username: user.username,
    loginStreak: user.loginStreak,
    rewardPoints: user.rewardPoints,
    isFirstLogin: user.isFirstLogin,
    lastLoginDate: user.lastLoginDate?.toISOString() ?? null,
  });
});

export default router;
