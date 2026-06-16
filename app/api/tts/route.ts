import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Gemini text-to-speech. Returns base64 PCM audio the browser can play.
// Uses the same GEMINI_API_KEY already configured for the chat route.
export async function POST(req: Request) {
  try {
    const { text } = await req.json();
    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "No text" }, { status: 400 });
    }

    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      return NextResponse.json({ error: "No API key" }, { status: 500 });
    }

    // strip emojis so the voice doesn't read them
    const clean = text.replace(/[^\x20-\x7E]/g, " ").replace(/\s+/g, " ").trim();

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${key}`;

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                // style prompt -> calm, refined AI assistant (JARVIS vibe)
                text: `Read the following the way a sophisticated AI assistant speaks to its creator: calm, composed, articulate, refined British tone, measured pacing. Do not add extra words. Text: ${clean}`,
              },
            ],
          },
        ],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              // "Charon" = deep male; very JARVIS-like
              prebuiltVoiceConfig: { voiceName: "Charon" },
            },
          },
        },
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      return NextResponse.json({ error: "TTS error", detail }, { status: 502 });
    }

    const data = await res.json();
    const part = data?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
    if (!part?.data) {
      return NextResponse.json({ error: "No audio" }, { status: 502 });
    }

    // mimeType looks like: audio/L16;codec=pcm;rate=24000
    const rateMatch = /rate=(\d+)/.exec(part.mimeType || "");
    const sampleRate = rateMatch ? parseInt(rateMatch[1], 10) : 24000;

    return NextResponse.json({ audio: part.data, sampleRate });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Unknown error" },
      { status: 500 }
    );
  }
}
