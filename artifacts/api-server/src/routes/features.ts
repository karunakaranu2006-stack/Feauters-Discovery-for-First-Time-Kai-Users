import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { featuresTable } from "@workspace/db";
import { getUserFromRequest } from "./auth";

const router: IRouter = Router();

// Seed feature data inline (used if DB is empty)
const SEED_FEATURES = [
  { name: "Upload Document", description: "Upload files to analyze with Kai", icon: "upload", category: "files", usageCount: 0 },
  { name: "Search Documents", description: "Search through your documents instantly", icon: "search", category: "search", usageCount: 0 },
  { name: "Ask Kai", description: "Ask any question and get an AI answer", icon: "message-circle", category: "ai", usageCount: 0 },
  { name: "Voice Input", description: "Speak your query using the microphone", icon: "mic", category: "accessibility", usageCount: 0 },
  { name: "Summarize", description: "Get a quick summary of any document", icon: "file-text", category: "ai", usageCount: 0 },
  { name: "Translate", description: "Translate content to different languages", icon: "globe", category: "ai", usageCount: 0 },
  { name: "Export Results", description: "Export your search results as PDF or CSV", icon: "download", category: "files", usageCount: 0 },
  { name: "Smart Filters", description: "Filter results by date, type, or topic", icon: "filter", category: "search", usageCount: 0 },
  { name: "Bookmarks", description: "Save your favorite results for later", icon: "bookmark", category: "general", usageCount: 0 },
  { name: "Share", description: "Share documents and insights with your team", icon: "share-2", category: "general", usageCount: 0 },
  { name: "History", description: "View your recent searches and actions", icon: "clock", category: "general", usageCount: 0 },
  { name: "Analytics", description: "See insights about your usage patterns", icon: "bar-chart-2", category: "ai", usageCount: 0 },
];

// Ensure features exist in DB
async function ensureFeaturesSeed() {
  const existing = await db.select().from(featuresTable).limit(1);
  if (!existing.length) {
    await db.insert(featuresTable).values(SEED_FEATURES);
  }
}

// GET /api/features/suggestions
router.get("/suggestions", async (req, res) => {
  await ensureFeaturesSeed();
  const context = req.query.context as string | undefined;
  const user = await getUserFromRequest(req);

  let suggestions;

  if (context === "firstTime" || (user && user.isFirstLogin)) {
    // Onboarding suggestions for first-time users
    suggestions = [
      { id: 1, title: "Upload your first document", description: "Get started by uploading a file for Kai to analyze", icon: "upload", action: "upload", category: "onboarding", isNew: true },
      { id: 2, title: "Ask Kai a question", description: "Type or speak any question to get an intelligent answer", icon: "message-circle", action: "ask", category: "onboarding", isNew: true },
      { id: 3, title: "Search for answers", description: "Use the search bar to find information instantly", icon: "search", action: "search", category: "onboarding", isNew: true },
      { id: 4, title: "Explore AI tools", description: "Discover powerful AI features built for you", icon: "sparkles", action: "explore", category: "onboarding", isNew: true },
    ];
  } else if (context === "idle") {
    // Idle suggestions
    suggestions = [
      { id: 5, title: "Try searching something", description: "You've been idle — try a quick search!", icon: "search", action: "search", category: "tip", isNew: false },
      { id: 6, title: "Explore new features", description: "There are features you haven't tried yet", icon: "compass", action: "explore", category: "tip", isNew: true },
      { id: 7, title: "Check your rewards", description: "See your login streak and earn bonus points", icon: "trophy", action: "rewards", category: "tip", isNew: false },
    ];
  } else {
    // Personalized suggestions for returning users
    suggestions = [
      { id: 8, title: "Continue where you left off", description: "Resume your last session instantly", icon: "play-circle", action: "history", category: "personalized", isNew: false },
      { id: 9, title: "Try voice input", description: "Speak your questions for hands-free use", icon: "mic", action: "voice", category: "personalized", isNew: true },
      { id: 10, title: "Summarize a document", description: "Get a quick AI summary of any file", icon: "file-text", action: "summarize", category: "personalized", isNew: false },
      { id: 11, title: "Translate content", description: "Translate your results to another language", icon: "globe", action: "translate", category: "personalized", isNew: false },
    ];
  }

  return res.json(suggestions);
});

// GET /api/features/all
router.get("/all", async (req, res) => {
  await ensureFeaturesSeed();
  const features = await db.select().from(featuresTable);
  return res.json(features);
});

// GET /api/features/templates
router.get("/templates", async (req, res) => {
  const templates = [
    { id: 1, title: "Research Report", description: "Create a comprehensive research summary", prompt: "Summarize the key findings from my uploaded documents about...", icon: "book-open", category: "research" },
    { id: 2, title: "Meeting Notes", description: "Extract action items from meeting notes", prompt: "Extract all action items and decisions from this document:", icon: "clipboard", category: "productivity" },
    { id: 3, title: "Q&A Session", description: "Ask questions about your documents", prompt: "Based on my documents, answer this question:", icon: "help-circle", category: "ai" },
    { id: 4, title: "Content Summary", description: "Get a quick 3-point summary", prompt: "Summarize this content in 3 bullet points:", icon: "list", category: "ai" },
    { id: 5, title: "Translation Request", description: "Translate content to another language", prompt: "Translate the following text to Spanish:", icon: "globe", category: "language" },
    { id: 6, title: "Data Extraction", description: "Pull specific data from documents", prompt: "Extract all dates, names, and numbers from:", icon: "database", category: "data" },
  ];
  return res.json(templates);
});

export default router;
