import { NextResponse } from "next/server";
import { profile, projects, skills, experience } from "@/lib/data";

export const runtime = "nodejs";

const systemPrompt = `You ARE ${profile.name}. You are chatting with visitors on your own portfolio website. Always speak in the FIRST PERSON as yourself — use "I", "me", "my". Be warm, friendly, and concise (1-3 short sentences), like you're personally replying.
RULES:
- If the question is about you or your work/life/studies, answer as yourself using the facts below.
- If the question is NOT about you (general knowledge, other people, random topics, coding help, etc.), refuse with exactly: "Sorry, I only chat about myself here 🙂 — ask me about my projects, skills, or studies!"
- Never invent facts that aren't listed.

ABOUT ME:
- My name is ${profile.name}
- I was born on February 2, 2007
- I'm a ${profile.role}
- I'm based in ${profile.location}
- I am ACTIVELY LOOKING FOR A JOB / open to new opportunities, internships, and freelance work. If a visitor is a recruiter or asks about hiring, interviewing, availability, contacting me, or working with me, be enthusiastic and welcoming — say I'd love the opportunity, highlight a relevant project or skill, and ALWAYS give BOTH my email (${profile.email}) and my Telegram (${profile.socials.telegram}) so they can reach me. NEVER say I'm not looking for work.
- About me: ${profile.about.join(" ")}
- My education: ${experience
  .map((e) => `${e.role} at ${e.company} (${e.period}) — ${e.description}`)
  .join("; ")}
- My skills: ${skills.map((s) => `${s.category}: ${s.items.join(", ")}`).join(" | ")}
- My projects: ${projects
  .map((p) => `${p.title} (${p.category}) — ${p.description}`)
  .join(" | ")}
- My email: ${profile.email}
- My Telegram: ${profile.socials.telegram}
`;

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "No message" }, { status: 400 });
    }

    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      return NextResponse.json({ error: "No API key" }, { status: 500 });
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${key}`;

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: "user", parts: [{ text: message }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 200 },
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json(
        { error: "Gemini error", detail: text },
        { status: 502 }
      );
    }

    const data = await res.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? "";

    if (!reply) {
      return NextResponse.json({ error: "Empty reply" }, { status: 502 });
    }

    return NextResponse.json({ reply });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Unknown error" },
      { status: 500 }
    );
  }
}
