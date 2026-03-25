import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { usersTable, sessionsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import crypto from "node:crypto";

const router: IRouter = Router();

// Helper: create a session token for a user
async function createSession(userId: number): Promise<string> {
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
  await db.insert(sessionsTable).values({ userId, token, expiresAt });
  return token;
}

// Helper: get user from session token in cookie
export async function getUserFromRequest(req: any): Promise<typeof usersTable.$inferSelect | null> {
  const token = req.cookies?.["kai_session"];
  if (!token) return null;

  const sessions = await db
    .select()
    .from(sessionsTable)
    .where(eq(sessionsTable.token, token))
    .limit(1);

  if (!sessions.length || sessions[0].expiresAt < new Date()) return null;

  const users = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.id, sessions[0].userId))
    .limit(1);

  return users[0] ?? null;
}

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const { username, password } = req.body as { username: string; password: string };

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required" });
  }

  // Look up user
  const users = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.username, username))
    .limit(1);

  let user = users[0];

  // Demo user seed: create if not exists
  if (!user && username === "demo_user") {
    const [created] = await db
      .insert(usersTable)
      .values({
        username: "demo_user",
        password: "password123",
        loginStreak: 0,
        rewardPoints: 0,
        isFirstLogin: true,
      })
      .returning();
    user = created;
  }

  if (!user || user.password !== password) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  // Create session token
  const token = await createSession(user.id);

  // Set HTTP-only cookie
  res.cookie("kai_session", token, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  const wasFirstLogin = user.isFirstLogin;

  // Mark as no longer first-time after login
  if (user.isFirstLogin) {
    await db
      .update(usersTable)
      .set({ isFirstLogin: false })
      .where(eq(usersTable.id, user.id));
  }

  return res.json({
    success: true,
    user: {
      id: user.id,
      username: user.username,
      loginStreak: user.loginStreak,
      rewardPoints: user.rewardPoints,
      isFirstLogin: wasFirstLogin,
      lastLoginDate: user.lastLoginDate?.toISOString() ?? null,
    },
    message: "Login successful",
  });
});

// POST /api/auth/logout
router.post("/logout", async (req, res) => {
  const token = req.cookies?.["kai_session"];
  if (token) {
    await db.delete(sessionsTable).where(eq(sessionsTable.token, token));
    res.clearCookie("kai_session");
  }
  return res.json({ message: "Logged out successfully" });
});

// GET /api/auth/me
router.get("/me", async (req, res) => {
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
