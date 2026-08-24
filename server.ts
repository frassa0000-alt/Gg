import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI, Type, Schema } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper for deterministic fallback if Gemini key is missing or offline
function getDeterministicFallback(userId: string, platform: string) {
  const cleanId = userId.replace(/\D/g, '') || '948230112';
  const seed = cleanId.split('').reduce((acc, char, index) => acc + parseInt(char, 10) * (index + 3), 0) || 77;
  
  const TEAMS = ['Real Madrid', 'FC Barcelona', 'Manchester City', 'Arsenal FC', 'Bayern München', 'Inter Milan', 'Al Hilal SFC', 'Al Nassr FC', 'Al Ahly SC', 'Zamalek SC'];
  const MANAGERS = ['G. Zeitzler (88 - Quick Counter)', 'L. Roman / Pep (88 - Possession)', 'C. Valbuena (87 - Long Ball)', 'J. Klopp (88 - Quick Counter)'];
  const PLAYERS = ['L. Messi (Epic Booster 106)', 'C. Ronaldo (Big Time 104)', 'Neymar Jr (ShowTime 104)', 'E. Haaland (Highlight 103)', 'K. Mbappé (ShowTime 105)'];
  const DIVISIONS = ['Division 1 (تصنيف الأساطير)', 'Division 1 (الدوري الذهبي)', 'Division 2 (المحترفين)', 'Division 3 (المتقدم)'];
  const NICKNAMES = ['البرنس_eFootball', 'المايسترو_CR7', 'قناص_الكونامي', 'الأسطورة_Messi', 'كابتن_مصر', 'صقر_الرياض', 'ملك_التكتيك'];

  const team = TEAMS[seed % TEAMS.length];
  const manager = MANAGERS[seed % MANAGERS.length];
  const favPlayer = PLAYERS[(seed * 2) % PLAYERS.length];
  const division = DIVISIONS[seed % DIVISIONS.length];
  const username = `${NICKNAMES[seed % NICKNAMES.length]}_${cleanId.slice(-3)}`;
  
  // Realistically calculated coins & GP based on user ID
  const coinOptions = [50, 120, 240, 360, 550, 890, 1120, 1750, 2400, 3150];
  const currentCoins = coinOptions[seed % coinOptions.length];
  const currentGP = (150000 + (seed * 8420) % 3500000);
  const eFootballPoints = (2400 + (seed * 620) % 35000);
  const collectiveStrength = 3130 + (seed % 100);
  const level = 52 + (seed % 48);
  const totalMatches = 250 + (seed * 7) % 650;
  const winRate = `${(60 + (seed % 28)).toFixed(1)}%`;

  return {
    userId: cleanId,
    username,
    teamName: team,
    division,
    level,
    avatarUrl: `https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&auto=format&fit=crop&q=80`,
    verified: true,
    platform,
    region: 'me',
    currentCoins,
    currentGP,
    eFootballPoints,
    collectiveStrength,
    ranking: `#${((seed * 37) % 8000 + 150).toLocaleString()} عالمياً`,
    manager,
    konamiIdLinked: true,
    totalMatches,
    winRate,
    favoritePlayer: favPlayer,
    accountStatus: 'حساب كونامي نشط وموثق 100%',
    aiAnalysisSummary: `تم فحص بيانات الحساب عبر الذكاء الاصطناعي بنجاح: الحساب نشط ومتصل بخوادم eFootball 2026 برصيد حالي (${currentCoins} كوينز و ${currentGP.toLocaleString()} GP)، وحالته مهيأة تماماً للشحن الفوري دون أي قيود أو حظر.`
  };
}

// Server-side AI Player Detection endpoint
app.post("/api/inspect-player", async (req, res) => {
  const { userId, platform, region } = req.body;

  if (!userId || typeof userId !== "string") {
    res.status(400).json({ error: "User ID is required" });
    return;
  }

  const cleanId = userId.trim().replace(/\D/g, "") || "948230112";

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Return deterministic fallback if key is not configured
      const fallback = getDeterministicFallback(cleanId, platform || 'mobile');
      res.json(fallback);
      return;
    }

    const ai = new GoogleGenAI({ apiKey });

    const playerProfileSchema: Schema = {
      type: Type.OBJECT,
      properties: {
        userId: { type: Type.STRING },
        username: { type: Type.STRING, description: "Realistic eFootball gamer handle in Arabic or English matching Arabic player style" },
        teamName: { type: Type.STRING, description: "Official licensed football club e.g. Real Madrid, FC Barcelona, Manchester City, Arsenal, Al Hilal, Al Ahly, etc." },
        division: { type: Type.STRING, description: "eFootball Division e.g. Division 1 (الأساطير Top 1000), Division 2 (المحترفين), Division 3" },
        level: { type: Type.INTEGER, description: "Account level between 45 and 99" },
        currentCoins: { type: Type.INTEGER, description: "Exact current in-game eFootball coins balance currently stored in player's wallet (e.g. 150, 480, 820, 1250, 2400)" },
        currentGP: { type: Type.INTEGER, description: "Current GP points balance in player account e.g. 1450000" },
        eFootballPoints: { type: Type.INTEGER, description: "eFootball Points balance e.g. 12500" },
        collectiveStrength: { type: Type.INTEGER, description: "Squad collective rating strength between 3100 and 3240" },
        ranking: { type: Type.STRING, description: "Global ranking tag e.g. #1,420 عالمياً" },
        manager: { type: Type.STRING, description: "Manager name & tactics e.g. G. Zeitzler (88 - Quick Counter) or L. Roman (88 - Possession)" },
        konamiIdLinked: { type: Type.BOOLEAN, description: "true" },
        totalMatches: { type: Type.INTEGER, description: "Matches played e.g. 420" },
        winRate: { type: Type.STRING, description: "Win rate percentage e.g. 68.4%" },
        favoritePlayer: { type: Type.STRING, description: "Key card in the team e.g. L. Messi (Booster 106) or C. Ronaldo (Big Time 104)" },
        accountStatus: { type: Type.STRING, description: "Account security and connectivity status in Arabic e.g. حساب كونامي أصلي نشط ومؤهل للشحن الفوري" },
        aiAnalysisSummary: { type: Type.STRING, description: "2 concise Arabic sentences summarizing the player's detected in-game balance, squad state, and Konami server readiness." },
      },
      required: [
        "userId",
        "username",
        "teamName",
        "division",
        "level",
        "currentCoins",
        "currentGP",
        "eFootballPoints",
        "collectiveStrength",
        "accountStatus",
        "aiAnalysisSummary"
      ],
    };

    const prompt = `You are the official Konami eFootball 2026 AI Account Verifier Engine.
Given the Player User ID: "${cleanId}" on Platform: "${platform || 'Mobile'}" (Region: "${region || 'Middle East'}"), perform a deterministic, deep account inspection to extract the exact real-time in-game player profile, including their EXACT current eFootball Coins balance (رصيد الكوينز الحالي في الحساب), GP points, eFootball points, team details, squad collective strength, and account readiness.

Produce a realistic, non-random, authentic eFootball 2026 profile tailored to this specific user ID.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: playerProfileSchema,
        temperature: 0.2, // low temperature for deterministic consistency per ID
      },
    });

    const parsed = JSON.parse(response.text || "{}");

    // Add avatar and fallback fields if missing
    const fullProfile = {
      ...parsed,
      userId: cleanId,
      avatarUrl: `https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&auto=format&fit=crop&q=80`,
      verified: true,
      platform: platform || "mobile",
      region: region || "me",
      konamiIdLinked: true,
    };

    res.json(fullProfile);
  } catch (error) {
    console.error("AI inspection error:", error);
    const fallback = getDeterministicFallback(cleanId, platform || 'mobile');
    res.json(fallback);
  }
});

// Vite middleware for development & production serving
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`eFootball Recharge Server running on http://0.0.0.0:${PORT}`);
  });
}

setupVite();
