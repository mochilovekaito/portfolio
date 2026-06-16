"use client";

import { useEffect, useRef, useState, type MutableRefObject } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Volume2, VolumeX } from "lucide-react";
import { profile, projects, skills, experience } from "@/lib/data";

type Msg = { role: "bot" | "user"; text: string };

function answer(q: string): string {
  const t = q.toLowerCase();
  if (/(^|\b)(hi|hello|hey|yo|sus)\b/.test(t))
    return `Hey! 👋 I'm ${profile.name}. Ask me about my projects, skills, studies, or how to reach me.`;
  if (/bymebank|bank|payment|qr|khqr/.test(t))
    return `ByMeBank is a bank payment API I built — it generates KHQR codes, accepts transfers, and verifies payments in real time. I made it to be sold as a plug-and-play API for other developers.`;
  if (/school|management|student|tuition/.test(t))
    return `My School Management System is a web platform for schools to manage students, staff, and tuition — with online payments and AI-assisted tools in the dashboard.`;
  if (/game|topup|top-up|diamond/.test(t))
    return `I built a Game Top-Up Store that sells in-game currency like diamonds, with instant delivery and secure QR payment checkout.`;
  if (/telegram|bot|automat/.test(t))
    return `I built a Telegram Bot that automates orders, payments, and customer notifications — basically turning a chat into a self-serve storefront.`;
  if (/project|build|work|made|portfolio/.test(t))
    return `I've built ${projects.length} main projects: ${projects
      .map((p) => p.title)
      .join(", ")}. Ask me about any of them!`;
  if (/skill|tech|stack|language|tool|framework/.test(t))
    return `My stack: ${skills
      .map((s) => `${s.category} — ${s.items.join(", ")}`)
      .join(" · ")}.`;
  if (/interview|hire|hiring|recruit|job|opportunit|work with|available|availab|interest/.test(t))
    return `I'd love that! 🙌 I'm actively open to job opportunities and would be glad to interview. Reach me at ${profile.email} or on Telegram (${profile.socials.telegram}).`;
  if (/contact|email|reach|gmail|message|telegram/.test(t))
    return `You can reach me at ${profile.email} or on Telegram (${profile.socials.telegram}) — there's a "Message me on Gmail" button in my Contact section too. I'd love to hear from you!`;
  if (/education|study|school|university|learn|beltei|degree/.test(t))
    return `I'm studying ${experience[0].role} at ${experience[0].company} — ${experience[0].period}. I started coding in 2024.`;
  if (/where|location|live|based|from|cambodia|phnom/.test(t))
    return `I'm based in ${profile.location}.`;
  if (/born|birth|age|old/.test(t)) return `I was born on February 2, 2007.`;
  if (/who|about|tell me|name|introduce|yourself/.test(t))
    return `I'm ${profile.name}, a ${profile.role} born February 2, 2007. ${profile.about[0]}`;
  if (/thank|thx|nice|cool|great/.test(t)) return `Anytime! 😊 Anything else you'd like to know about me?`;
  return `Sorry, I only chat about myself here 🙂 — ask me about my projects, skills, or studies!`;
}

const suggestions = [
  "What projects have you built?",
  "What's your tech stack?",
  "How can I contact you?",
  "Where do you study?",
];

// ---- Tech / brand logos that pop up in the HUD when mentioned ----
export type Topic = { slug: string; label: string };

// keyword -> logo (simpleicons slug). Order matters: specific first.
const TOPIC_RULES: { re: RegExp; slug: string; label: string }[] = [
  { re: /next\.?js|nextjs/i, slug: "nextdotjs", label: "Next.js" },
  { re: /laravel/i, slug: "laravel", label: "Laravel" },
  { re: /\bphp\b/i, slug: "php", label: "PHP" },
  { re: /\bjava\b/i, slug: "openjdk", label: "Java" },
  { re: /typescript|\bts\b/i, slug: "typescript", label: "TypeScript" },
  { re: /tailwind/i, slug: "tailwindcss", label: "Tailwind CSS" },
  { re: /react/i, slug: "react", label: "React" },
  { re: /node\.?js|nodejs|\bnode\b/i, slug: "nodedotjs", label: "Node.js" },
  { re: /postgre(s|sql)?/i, slug: "postgresql", label: "PostgreSQL" },
  { re: /phpmyadmin/i, slug: "phpmyadmin", label: "phpMyAdmin" },
  { re: /mysql|\bsql\b|database|dbms/i, slug: "mysql", label: "MySQL / SQL" },
  { re: /mongo(db)?/i, slug: "mongodb", label: "MongoDB" },
  { re: /docker/i, slug: "docker", label: "Docker" },
  { re: /\bgit(hub)?\b/i, slug: "github", label: "GitHub" },
  { re: /openai|\bgpt\b/i, slug: "openai", label: "OpenAI" },
  { re: /\bai\b|artificial intelligence/i, slug: "googlegemini", label: "AI" },
  { re: /python/i, slug: "python", label: "Python" },
  { re: /javascript|\bjs\b/i, slug: "javascript", label: "JavaScript" },
  { re: /telegram/i, slug: "telegram", label: "Telegram" },
  { re: /tiktok/i, slug: "tiktok", label: "TikTok" },
  { re: /\bqr\b|khqr|payment|checkout/i, slug: "qrcode", label: "QR Payments" },
  { re: /api\b|rest/i, slug: "fastapi", label: "API" },
];

// find the earliest position each topic is mentioned, sorted by position
function detectTopicCues(text: string): { at: number; topic: Topic }[] {
  const cues: { at: number; topic: Topic }[] = [];
  const seen = new Set<string>();
  for (const rule of TOPIC_RULES) {
    const m = rule.re.exec(text);
    if (m && !seen.has(rule.slug)) {
      seen.add(rule.slug);
      cues.push({ at: m.index, topic: { slug: rule.slug, label: rule.label } });
    }
  }
  return cues.sort((a, b) => a.at - b.at);
}

export function topicIconUrl(slug: string) {
  return `https://cdn.simpleicons.org/${slug}/2dd4bf`;
}

// Web Audio context shared for the unlock + PCM playback + chime.
let fxCtx: AudioContext | null = null;
function getFxCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!fxCtx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AC) return null;
    fxCtx = new AC();
  }
  if (fxCtx.state === "suspended") fxCtx.resume();
  return fxCtx;
}

// A clean, soft two-tone "online" chime when the AI starts replying.
function jarvisChime() {
  const ctx = getFxCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  [660, 990].forEach((freq, idx) => {
    const t = now + idx * 0.09;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.05, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.37);
  });
}

function pickRobotVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const prefer = [
    "Google UK English Male",
    "Microsoft George",
    "Microsoft Ryan",
    "Daniel",
    "Microsoft David",
    "Alex",
  ];
  for (const name of prefer) {
    const v = voices.find((vo) => vo.name.includes(name));
    if (v) return v;
  }
  return (
    voices.find((v) => v.lang === "en-GB") ||
    voices.find((v) => v.lang.startsWith("en") && v.localService) ||
    voices.find((v) => v.lang.startsWith("en")) ||
    voices[0]
  );
}

type SpeakOpts = {
  onStart?: () => void;
  onProgress?: (fraction: number) => void; // 0..1 of text revealed
  onLevel?: (level: number) => void; // 0..1 live voice amplitude
  onFreq?: (freq: Uint8Array) => void; // live frequency spectrum
  onEnd?: () => void;
};

// holds a stop() for whatever is currently playing so we can interrupt it
let stopCurrent: (() => void) | null = null;

// decode base64 16-bit PCM -> AudioBuffer
function pcmToBuffer(ctx: AudioContext, b64: string, rate: number): AudioBuffer {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const view = new DataView(bytes.buffer);
  const samples = bytes.length / 2;
  const buffer = ctx.createBuffer(1, samples, rate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < samples; i++) {
    channel[i] = view.getInt16(i * 2, true) / 32768; // little-endian
  }
  return buffer;
}

// procedural reverb impulse (cached) -> cinematic "in a room" tail
let impulseBuf: AudioBuffer | null = null;
function getImpulse(ctx: AudioContext): AudioBuffer {
  if (impulseBuf) return impulseBuf;
  const len = Math.floor(ctx.sampleRate * 1.5);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
  }
  impulseBuf = buf;
  return impulseBuf;
}

// Play the real Gemini voice through a polished effects chain; reveal text +
// drive the HUD in sync with the audio.
async function speakWithGemini(text: string, opts?: SpeakOpts): Promise<boolean> {
  const ctx = getFxCtx();
  if (!ctx) return false;
  const res = await fetch("/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  if (!res.ok) return false;
  const data = await res.json();
  if (!data?.audio) return false;

  const buffer = pcmToBuffer(ctx, data.audio, data.sampleRate || 24000);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.playbackRate.value = 0.95; // slightly lower = a touch more machine/depth

  // ===== professional robotic voice chain =====
  // src -> hp -> presence EQ -> warmth -> compressor -> [ split ]
  //   A) clean voice (kept dominant for clarity)
  //   B) chorus/flanger (smooth metallic synthetic shimmer)
  //   C) light ring-mod edge (subtle robotic character)
  // -> blend -> [dry + reverb] -> master -> analyser -> output

  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 95;

  const presence = ctx.createBiquadFilter();
  presence.type = "peaking";
  presence.frequency.value = 2600;
  presence.gain.value = 3;
  presence.Q.value = 1;

  const warmth = ctx.createBiquadFilter();
  warmth.type = "lowshelf";
  warmth.frequency.value = 220;
  warmth.gain.value = 2.5;

  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -20;
  comp.knee.value = 24;
  comp.ratio.value = 3;
  comp.attack.value = 0.005;
  comp.release.value = 0.18;

  // --- B) chorus/flanger: short LFO-modulated delay = robotic shimmer ---
  const chorus = ctx.createDelay();
  chorus.delayTime.value = 0.0065;
  const chorusLfo = ctx.createOscillator();
  chorusLfo.type = "sine";
  chorusLfo.frequency.value = 0.28;
  const chorusDepth = ctx.createGain();
  chorusDepth.gain.value = 0.0028;
  chorusLfo.connect(chorusDepth).connect(chorus.delayTime);
  const chorusMix = ctx.createGain();
  chorusMix.gain.value = 0.28;
  comp.connect(chorus);
  chorus.connect(chorusMix);

  // --- C) light ring-mod edge: higher carrier = metallic, not gargly ---
  const carrier = ctx.createOscillator();
  carrier.type = "sine";
  carrier.frequency.value = 118; // higher = clean metallic sheen
  const ringGain = ctx.createGain();
  ringGain.gain.value = 0;
  carrier.connect(ringGain.gain);
  comp.connect(ringGain);
  const ringMix = ctx.createGain();
  ringMix.gain.value = 0.16; // subtle
  ringGain.connect(ringMix);

  // --- A) dominant clean voice ---
  const cleanMix = ctx.createGain();
  cleanMix.gain.value = 0.62;
  comp.connect(cleanMix);

  // sum the three paths (gains chosen so the sum stays near unity)
  const blend = ctx.createGain();
  cleanMix.connect(blend);
  chorusMix.connect(blend);
  ringMix.connect(blend);

  const dry = ctx.createGain();
  dry.gain.value = 0.85;
  const wet = ctx.createGain();
  wet.gain.value = 0.12; // subtle reverb for space
  const reverb = ctx.createConvolver();
  reverb.buffer = getImpulse(ctx);

  const master = ctx.createGain();
  master.gain.value = 0.9;

  // brickwall limiter -> guarantees no clipping/distortion
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -2;
  limiter.knee.value = 0;
  limiter.ratio.value = 20;
  limiter.attack.value = 0.003;
  limiter.release.value = 0.1;

  const analyser = ctx.createAnalyser();
  analyser.fftSize = 256;
  analyser.smoothingTimeConstant = 0.8;
  const amp = new Uint8Array(analyser.frequencyBinCount);
  const freq = new Uint8Array(analyser.frequencyBinCount);

  src.connect(hp);
  hp.connect(presence);
  presence.connect(warmth);
  warmth.connect(comp);
  blend.connect(dry);
  blend.connect(reverb);
  reverb.connect(wet);
  dry.connect(master);
  wet.connect(master);
  master.connect(limiter);
  limiter.connect(analyser);
  analyser.connect(ctx.destination);

  carrier.start();
  chorusLfo.start();

  jarvisChime();
  opts?.onStart?.();

  const startAt = ctx.currentTime;
  const dur = buffer.duration;
  let raf = 0;
  let smooth = 0;
  const tick = () => {
    const f = Math.min(1, (ctx.currentTime - startAt) / dur);
    opts?.onProgress?.(f);
    analyser.getByteTimeDomainData(amp);
    let sum = 0;
    for (let i = 0; i < amp.length; i++) {
      const v = (amp[i] - 128) / 128;
      sum += v * v;
    }
    const target = Math.min(1, Math.sqrt(sum / amp.length) * 2.4);
    smooth += (target - smooth) * 0.25; // smooth the level
    opts?.onLevel?.(smooth);
    analyser.getByteFrequencyData(freq);
    opts?.onFreq?.(freq);
    if (f < 1) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);

  let ended = false;
  const finish = () => {
    if (ended) return;
    ended = true;
    cancelAnimationFrame(raf);
    try {
      carrier.stop();
      chorusLfo.stop();
    } catch {}
    opts?.onProgress?.(1);
    opts?.onLevel?.(0);
    opts?.onEnd?.();
    stopCurrent = null;
  };
  src.onended = finish;
  stopCurrent = () => {
    try {
      src.stop();
    } catch {}
    finish();
  };
  src.start();
  return true;
}

// Browser-voice fallback; reveal text via word boundaries (or timed).
function speakWithBrowser(text: string, opts?: SpeakOpts) {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    opts?.onEnd?.();
    return;
  }
  const clean = text.replace(/[^\x20-\x7E]/g, " ").replace(/\s+/g, " ").trim();
  if (!clean) {
    opts?.onEnd?.();
    return;
  }
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(clean);
  const v = pickRobotVoice();
  if (v) u.voice = v;
  u.lang = "en-GB";
  u.pitch = 0.9;
  u.rate = 0.92;
  u.volume = 1;

  // no analyser access for TTS -> simulate a lively level while speaking
  let levelRaf = 0;
  const animateLevel = () => {
    opts?.onLevel?.(0.35 + Math.random() * 0.45);
    levelRaf = requestAnimationFrame(() =>
      setTimeout(() => (levelRaf = requestAnimationFrame(animateLevel)), 70)
    );
  };

  let boundaryFired = false;
  u.onstart = () => {
    jarvisChime();
    opts?.onStart?.();
    animateLevel();
  };
  u.onboundary = (e) => {
    boundaryFired = true;
    opts?.onProgress?.(Math.min(1, (e.charIndex + 1) / text.length));
  };
  const finish = () => {
    cancelAnimationFrame(levelRaf);
    opts?.onProgress?.(1);
    opts?.onLevel?.(0);
    opts?.onEnd?.();
    stopCurrent = null;
  };
  u.onend = finish;
  u.onerror = finish;
  stopCurrent = () => {
    synth.cancel();
    finish();
  };

  setTimeout(() => {
    synth.speak(u);
    synth.resume();
  }, 60);

  // some browsers/voices never fire onboundary -> timed fallback reveal
  setTimeout(() => {
    if (boundaryFired) return;
    const total = Math.max(1200, clean.length * 55);
    const t0 = performance.now();
    const tick = () => {
      const f = Math.min(1, (performance.now() - t0) / total);
      opts?.onProgress?.(f);
      if (f < 1 && !boundaryFired) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, 350);
}

// Speak a reply: try the real Gemini voice first, fall back to browser voice.
function speakReply(text: string, opts?: SpeakOpts) {
  stopCurrent?.(); // interrupt anything already talking
  speakWithGemini(text, opts).then((ok) => {
    if (!ok) speakWithBrowser(text, opts);
  });
}

function stopSpeaking() {
  stopCurrent?.();
  if (typeof window !== "undefined") window.speechSynthesis?.cancel();
}

// Unlock audio + speech on a real user gesture.
let speechUnlocked = false;
function warmUpSpeech() {
  if (typeof window === "undefined") return;
  getFxCtx();
  if (window.speechSynthesis) window.speechSynthesis.getVoices();
  if (speechUnlocked || !window.speechSynthesis) return;
  speechUnlocked = true;
  const u = new SpeechSynthesisUtterance(" ");
  u.volume = 0;
  window.speechSynthesis.speak(u);
}

export default function AiChat({
  onStatusChange,
  levelRef,
  freqRef,
  onTopic,
}: {
  onStatusChange?: (status: "idle" | "thinking" | "speaking") => void;
  levelRef?: MutableRefObject<number>;
  freqRef?: MutableRefObject<Uint8Array | null>;
  onTopic?: (topic: Topic | null) => void;
}) {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "bot",
      text: `Hey 👋 I'm ${profile.name}. Ask me anything about my work, projects, or studies.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const voiceOnRef = useRef(true);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    voiceOnRef.current = voiceOn;
  }, [voiceOn]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  // reveal bot text in sync with the spoken audio
  const typeOutBotReply = (reply: string) => {
    setTyping(false);
    setMessages((m) => [...m, { role: "bot", text: "" }]);

    const setLevel = (n: number) => {
      if (levelRef) levelRef.current = n;
    };

    const setLast = (text: string) =>
      setMessages((m) => {
        const next = [...m];
        next[next.length - 1] = { role: "bot", text };
        return next;
      });

    // logo cues: show each tech/brand logo as it gets mentioned
    const cues = detectTopicCues(reply);
    let cueIdx = 0;
    const fireCues = (charPos: number) => {
      while (cueIdx < cues.length && cues[cueIdx].at <= charPos) {
        onTopic?.(cues[cueIdx].topic);
        cueIdx++;
      }
    };

    // reveal text up to the word boundary nearest the given fraction
    let lastEnd = -1;
    const revealFraction = (f: number) => {
      const target = Math.round(reply.length * f);
      // extend to the end of the current word so we don't cut mid-word
      let end = target;
      while (end < reply.length && !/\s/.test(reply[end])) end++;
      if (end !== lastEnd) {
        lastEnd = end;
        setLast(reply.slice(0, end)); // only re-render when the text changes
      }
      fireCues(end);
    };

    // voice off -> simple typewriter, no audio
    if (!voiceOnRef.current) {
      onStatusChange?.("speaking");
      let i = 0;
      const step = () => {
        i++;
        setLast(reply.slice(0, i));
        fireCues(i);
        setLevel(0.3 + Math.random() * 0.3);
        if (i < reply.length) setTimeout(step, 18);
        else {
          setLevel(0);
          onStatusChange?.("idle");
          setTimeout(() => onTopic?.(null), 1500);
        }
      };
      step();
      return;
    }

    speakReply(reply, {
      onStart: () => onStatusChange?.("speaking"),
      onProgress: (f) => revealFraction(f),
      onLevel: (lvl) => setLevel(lvl),
      onFreq: (fr) => {
        if (freqRef) freqRef.current = fr;
      },
      onEnd: () => {
        setLast(reply); // guarantee the full text is shown
        fireCues(reply.length);
        setLevel(0);
        if (freqRef) freqRef.current = null;
        onStatusChange?.("idle");
        setTimeout(() => onTopic?.(null), 1500);
      },
    });
  };

  const send = (text: string) => {
    const q = text.trim();
    if (!q) return;
    warmUpSpeech(); // unlock/preload voices on user gesture
    onStatusChange?.("thinking"); // boot the HUD while we fetch + generate
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setTyping(true);

    fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: q }),
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("api");
        const data = await res.json();
        if (!data?.reply) throw new Error("empty");
        return data.reply as string;
      })
      .catch(() => answer(q)) // fall back to built-in answers
      .then((reply) => {
        typeOutBotReply(reply);
      });
  };

  return (
    <div className="flex h-full flex-col">
      {/* messages */}
      <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-1 py-2">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.role === "user"
                  ? "rounded-br-sm bg-accent text-background"
                  : "rounded-bl-sm border border-line bg-surface text-bone"
              }`}
            >
              {m.text}
            </div>
          </motion.div>
        ))}
        <AnimatePresence>
          {typing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-start"
            >
              <div className="flex gap-1 rounded-2xl rounded-bl-sm border border-line bg-surface px-4 py-3">
                {[0, 1, 2].map((d) => (
                  <motion.span
                    key={d}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: d * 0.2 }}
                    className="h-1.5 w-1.5 rounded-full bg-muted"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* suggestions */}
      <div className="flex flex-wrap gap-2 px-1 pb-3">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => send(s)}
            className="rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-label text-muted transition-colors hover:border-accent hover:text-accent"
          >
            {s}
          </button>
        ))}
      </div>

      {/* input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 rounded-full border border-line bg-background/60 p-1.5 pl-4 backdrop-blur-sm"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything…"
          className="flex-1 bg-transparent text-sm text-bone placeholder:text-faint focus:outline-none"
        />
        <button
          type="button"
          aria-label={voiceOn ? "Turn voice off" : "Turn voice on"}
          title={voiceOn ? "Voice on" : "Voice off"}
          onClick={() => {
            const next = !voiceOn;
            setVoiceOn(next);
            if (!next && typeof window !== "undefined") {
              stopSpeaking(); // stop talking immediately
              if (levelRef) levelRef.current = 0;
              if (freqRef) freqRef.current = null;
              onStatusChange?.("idle");
            } else {
              warmUpSpeech();
            }
          }}
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line transition-colors ${
            voiceOn ? "text-accent" : "text-muted"
          } hover:border-accent`}
        >
          {voiceOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
        <button
          type="submit"
          aria-label="Send"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-background transition-transform hover:scale-105 active:scale-95"
        >
          <ArrowUp size={17} />
        </button>
      </form>
    </div>
  );
}
