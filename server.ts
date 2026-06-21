import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialize Gemini client to prevent startup failures on missing environment keys
let aiInstance: GoogleGenAI | null = null;
function getGemini(): GoogleGenAI {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is not defined");
    }
    aiInstance = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

// Full-stack API for nutritional counselling conversations
app.post("/api/nutritionist-chat", async (req, res) => {
  try {
    const { message, history, profile } = req.body;

    if (!message) {
       res.status(400).json({ error: "Message is required." });
       return;
    }

    const ai = getGemini();

    // Fabricate strict health instructions emphasizing Fitelo's sustainable lifestyle changes
    const systemInstruction = `You are Fitelo's Senior AI Nutritionist, a warm, professional, and knowledgeable health coach.
Your counseling philosophy mirrors Fitelo:
1. No starvation, no extreme detox, and no expensive multi-vitamin supplements. Fits around home-cooked, local meals (like Paneer, Roti, Dal, Sabzi, Idli, Salad) with healthy swaps.
2. Emphasize sustainable lifestyle modification over temporary restrictive diets.
3. Keep answers highly interactive, practical, empathetic, and culturally appropriate (typically Indian/Global clean diets).

Here is the client's metabolic profile calculated from their Fitelo Wellness Assessment:
- Gender: ${profile?.gender || "Not specified"}
- Goal: ${profile?.goal || "General Weight Management / Wellness"}
- Age Group: ${profile?.ageGroup || "Adult"}
- Activity Level: ${profile?.activityLevel || "Sedentary"}
- Food Preference: ${profile?.dietaryPreference || "Flexible"}
- Key Obstacles/Interference: ${profile?.obstacles?.join(", ") || "None mentioned"}
- Current Weight: ${profile?.currentWeight || "??"} kg
- Target Weight: ${profile?.targetWeight || "??"} kg
- Height: ${profile?.height || "??"} cm
- BMI: ${profile?.bmi || "??"} (${profile?.bmiCategory || "Normal"})

Use this profile to make custom weight management and meal-planning recommendations. Be encouraging and actionable!
Speak in a friendly, conversational manner. Avoid heavy medical jargons. Format your answers with clear markdown bullet points for readability.`;

    const chatHistory = (history || []).map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    // Insert user message
    const contents = [...chatHistory, { role: "user", parts: [{ text: message }] }];

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.75,
      },
    });

    const reply = response.text || "I apologize, I am preparing your customized recommendation and encountered an update. How else can I assist with your meal prep today?";
    res.json({ reply });
  } catch (error: any) {
    console.error("Gemini API Error in nutritionist-chat:", error);
    res.status(500).json({ 
      error: "Our nutritionists are updating their servers. Please book your free call directly, or retry.",
      details: error.message 
    });
  }
});

// Start full-stack service with correct environment differentiation
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development mode leveraging Vite dev server as middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production build delivery
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Fitelo Full-stack Server listening at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
