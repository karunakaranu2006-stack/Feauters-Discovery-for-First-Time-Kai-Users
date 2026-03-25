import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { userActivityTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { getUserFromRequest } from "./auth";

const router: IRouter = Router();

// POST /api/activity
router.post("/", async (req, res) => {
  const user = await getUserFromRequest(req);
  if (!user) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  const { action } = req.body as { action: string };
  if (!action) {
    return res.status(400).json({ error: "Action is required" });
  }

  await db.insert(userActivityTable).values({
    userId: user.id,
    action,
    timestamp: new Date(),
  });

  return res.json({ message: "Activity tracked" });
});

// GET /api/activity/recent
router.get("/recent", async (req, res) => {
  const user = await getUserFromRequest(req);
  if (!user) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  const activity = await db
    .select()
    .from(userActivityTable)
    .where(eq(userActivityTable.userId, user.id))
    .orderBy(desc(userActivityTable.timestamp))
    .limit(20);

  return res.json(
    activity.map((a) => ({
      id: a.id,
      action: a.action,
      timestamp: a.timestamp.toISOString(),
    }))
  );
});

export default router;
