"use client";

import { useLanguage } from "./LanguageProvider";

const LINKEDIN_URL = "https://www.linkedin.com/in/prasanth-raji-17a395108/";

const translations = {
  en: {
    overline: "Get In Touch",
    headingPre: "Let\u2019s Build Something ",
    headingAccent: "Amazing",
    bio: "Open to frontend / full stack roles, technical leadership opportunities, and select consulting engagements. Based in Abu Dhabi, UAE.",
    links: [
      { label: "Email me",       href: "mailto:shaneprashanth@gmail.com", primary: true },
      { label: "LinkedIn",       href: LINKEDIN_URL,                       primary: true },
      { label: "GitHub",         href: "https://github.com/Prasanth301993", primary: false },
      { label: "Stack Overflow", href: "https://stackoverflow.com/users/16376982/prashanth-shane", primary: false },
    ],
    email: "shaneprashanth@gmail.com",
    location: "Abu Dhabi, UAE / Chennai, India",
  },
  ar: {
    overline: "\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u064a",
    headingPre: "\u0644\u0646\u0628\u0646\u064a \u0634\u064a\u0626\u0627\u064b ",
    headingAccent: "\u0631\u0627\u0626\u0639\u0627\u064b",
    bio: "\u0645\u0646\u0641\u062a\u062d \u0644\u0641\u0631\u0635 \u0627\u0644\u0648\u0627\u062c\u0647\u0627\u062a \u0627\u0644\u0623\u0645\u0627\u0645\u064a\u0629 \u0648\u0627\u0644\u062a\u0637\u0648\u064a\u0631 \u0627\u0644\u0643\u0627\u0645\u0644\u060c \u0648\u0641\u0631\u0635 \u0627\u0644\u0642\u064a\u0627\u062f\u0629 \u0627\u0644\u062a\u0642\u0646\u064a\u0629\u060c \u0648\u0645\u0634\u0627\u0631\u064a\u0639 \u0627\u0644\u0627\u0633\u062a\u0634\u0627\u0631\u0627\u062a. \u0645\u0642\u064a\u0645 \u0641\u064a \u0623\u0628\u0648\u0638\u0628\u064a\u060c \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062a.",
    links: [
      { label: "\u0631\u0627\u0633\u0644\u0646\u064a",     href: "mailto:shaneprashanth@gmail.com", primary: true },
      { label: "LinkedIn",        href: LINKEDIN_URL,                       primary: true },
      { label: "GitHub",          href: "https://github.com/Prasanth301993", primary: false },
      { label: "Stack Overflow",  href: "https://stackoverflow.com/users/16376982/prashanth-shane", primary: false },
    ],
    email: "shaneprashanth@gmail.com",
    location: "\u0623\u0628\u0648\u0638\u0628\u064a\u060c \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062a / \u062a\u0634\u064a\u0646\u0627\u064a\u060c \u0627\u0644\u0647\u0646\u062f",
  },
};

export function Contact() {
  const { lang } = useLanguage();
  const tx = translations[lang];

  return (
    <section id="contact" className="py-20 reveal">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-blue-500/10 via-violet-500/10 to-pink-500/10 p-10 text-center">
        {/* Glow blobs */}
        <div className="pointer-events-none absolute top-0 left-1/4 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative z-10 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">{tx.overline}</p>
          <h2 className="text-3xl font-bold sm:text-5xl">
            <span className="text-slate-100">{tx.headingPre}</span>
            <span className="gradient-text">{tx.headingAccent}</span>
          </h2>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-slate-400">{tx.bio}</p>

          <div className="flex flex-wrap justify-center gap-3">
            {tx.links.map((l) =>
              l.primary ? (
                <a key={l.label} href={l.href} className="btn-primary">
                  {l.label}
                </a>
              ) : (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="btn-outline">
                  {l.label}
                </a>
              )
            )}
          </div>

          <div className="space-y-1 text-xs text-slate-500">
            <p>{tx.email}</p>
            <p>{tx.location}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
