import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

// Using the latest 2026 SDK initialization
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: Request) {
  try {
    const { topic } = await req.json();

    if (!topic) return NextResponse.json({ error: "Topic is required" }, { status: 400 });

    // 🚀 THE FIX: Use the new Gemini 3 series model name
    // gemini-1.5-flash is retired. Use gemini-3.1-flash-lite-preview for free tier
    const model = genAI.getGenerativeModel({ model: "gemini-3.1-flash-lite-preview" });

    const prompt = `You are a helpful student tutor. Explain "${topic}" in simple terms. Keep it under 4 sentences.`;

    const result = await model.generateContent(prompt);
    const explanation = result.response.text();

    return NextResponse.json({ explanation });
  } catch (error: any) {
    console.error("❌ 2026 API Error:", error.message);
    
    // Friendly error for the UI
    let userMessage = "The AI is currently resting. Please try again in a moment.";
    if (error.message.includes("404")) userMessage = "Model update required. Please check developer settings.";
    
    return NextResponse.json({ error: userMessage }, { status: 500 });
  }
}