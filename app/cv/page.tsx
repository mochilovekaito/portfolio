import Link from "next/link";
import { projects } from "@/lib/data";
import PrintButton from "@/components/ui/PrintButton";

export const metadata = {
  title: "Hout Soksitchey — CV",
};

const SUMMARY = [
  "Motivated third-year Software Engineering student (Year 3, Semester 1) at BELTEI International University, seeking an internship or junior developer role.",
  "Self-taught programmer since 2024 who learns best by building real, working products instead of only following tutorials.",
  "Hands-on experience building payment APIs, web platforms, an e-commerce store, and Telegram automation bots.",
  "Comfortable across the full stack — frontend, backend, REST APIs, and QR / KHQR payment integration.",
  "Fast learner, adaptable, and eager to grow; communicates in Khmer (native) and English (intermediate).",
];

const TOP_SKILLS = [
  { label: "Frontend", value: "PHP, Laravel, React.js" },
  { label: "Backend", value: "Python, Node.js, Java" },
  { label: "Database", value: "MySQL / SQL, phpMyAdmin, DBMS" },
  { label: "Integrations & Tools", value: "KHQR / Payments, AI / OpenAI, Docker, Git, REST APIs" },
];

const PERSONAL = [
  ["Full Name", "Hout Soksitchey"],
  ["Date of Birth", "February 2, 2007"],
  ["Place of Birth", "Svay Kal, Santuk, Kampong Thom"],
  ["Nationality", "Cambodian"],
  ["Languages", "Khmer (Native), English (Intermediate)"],
  ["Current Address", "Chaom Chau 2, Phnom Penh"],
  ["Email", "soksithcheyhoout@gmail.com"],
  ["Telegram", "t.me/kaixite"],
];

const EDUCATION = [
  {
    period: "Present — Year 3, Semester 1",
    org: "BELTEI International University",
    role: "Bachelor of Software Engineering",
    desc: "Studying software engineering in Phnom Penh while building real production-style projects — payment APIs, a school management system, a game top-up store, and Telegram bots.",
  },
  {
    period: "2024",
    org: "Self-Taught",
    role: "Started Programming",
    desc: "Began my journey into software development — learning full-stack web, APIs, and automation by building real projects from day one.",
  },
];

const LANGUAGES = [
  { name: "Khmer", level: "Native", pct: 100 },
  { name: "English", level: "Intermediate", pct: 50 },
];

export default function CVPage() {
  return (
    <main className="cv-main min-h-screen bg-[#525659] py-6 md:py-10">
      <div className="no-print mx-auto mb-5 flex w-full max-w-[820px] items-center justify-between px-4">
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white"
        >
          ← Back to portfolio
        </Link>
        <PrintButton />
      </div>

      {/* A4 sheet */}
      <article className="cv-sheet mx-auto w-full max-w-[820px] bg-white text-[#222]">
        <div className="px-10 py-12 md:px-14 md:py-14">
          {/* header */}
          <header className="flex items-start justify-between gap-6 border-b-2 border-teal-600 pb-5">
            <div>
              <h1 className="font-serif text-[40px] font-light leading-none tracking-tight text-[#111]">
                Hout Soksitchey
              </h1>
              <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.3em] text-teal-700">
                Software Developer · Student
              </p>
              <p className="mt-2 text-[11.5px] text-gray-500">
                soksithcheyhoout@gmail.com · t.me/kaixite · Chaom Chau 2, Phnom Penh
              </p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/profile.jpg"
              alt="Hout Soksitchey"
              className="h-[150px] w-auto shrink-0 rounded-md object-contain"
            />
          </header>

          {/* summary */}
          <Section title="Summary">
            <ul className="space-y-1.5">
              {SUMMARY.map((s) => (
                <Bullet key={s}>{s}</Bullet>
              ))}
            </ul>
          </Section>

          {/* top skills */}
          <Section title="Top Skills">
            <ul className="space-y-1.5">
              {TOP_SKILLS.map((s) => (
                <Bullet key={s.label}>
                  <span className="font-semibold text-[#111]">{s.label}:</span>{" "}
                  {s.value}
                </Bullet>
              ))}
            </ul>
          </Section>

          {/* personal data */}
          <Section title="Personal Data">
            <div className="grid grid-cols-1 gap-x-10 gap-y-1.5 sm:grid-cols-2">
              {PERSONAL.map(([k, v]) => (
                <div key={k} className="flex gap-2 text-[12.5px]">
                  <span className="w-[110px] shrink-0 font-semibold text-[#111]">
                    {k}:
                  </span>
                  <span className="text-gray-600">{v}</span>
                </div>
              ))}
            </div>
          </Section>

          {/* education */}
          <Section title="Education">
            {EDUCATION.map((e) => (
              <div key={e.role} className="mb-4 last:mb-0">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[14px] font-semibold text-[#111]">
                    {e.role}
                  </h3>
                  <span className="shrink-0 text-[11px] italic text-gray-400">
                    {e.period}
                  </span>
                </div>
                <p className="text-[12.5px] font-semibold text-teal-700">
                  {e.org}
                </p>
                <p className="mt-1 text-[12.5px] leading-[1.65] text-gray-600">
                  {e.desc}
                </p>
              </div>
            ))}
          </Section>

          {/* projects */}
          <Section title="Projects">
            {projects.map((p) => (
              <div key={p.title} className="mb-3.5 last:mb-0">
                <div className="flex items-baseline gap-2">
                  <h3 className="text-[14px] font-semibold text-[#111]">
                    {p.title}
                  </h3>
                  <span className="text-[11px] text-gray-400">
                    — {p.category}
                  </span>
                </div>
                <p className="mt-0.5 text-[12.5px] leading-[1.6] text-gray-600">
                  {p.description}
                </p>
                {p.link && p.link !== "#" && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11.5px] text-teal-700 hover:underline"
                  >
                    {p.link}
                  </a>
                )}
              </div>
            ))}
          </Section>

          {/* languages */}
          <Section title="Languages">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {LANGUAGES.map((l) => (
                <div key={l.name}>
                  <div className="mb-1 flex items-baseline justify-between">
                    <span className="text-[12.5px] font-semibold text-[#111]">
                      {l.name}
                    </span>
                    <span className="text-[11px] text-gray-400">
                      {l.level} · {l.pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                    <div
                      className="h-full rounded-full bg-teal-600"
                      style={{ width: `${l.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </article>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-7">
      <h2 className="mb-2.5 flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.18em] text-teal-700">
        {title}
        <span className="h-px flex-1 bg-gray-200" />
      </h2>
      {children}
    </section>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2.5 text-[12.5px] leading-[1.6] text-gray-600">
      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-teal-600" />
      <span>{children}</span>
    </li>
  );
}
