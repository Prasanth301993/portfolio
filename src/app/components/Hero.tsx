"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "./LanguageProvider";

const careerStart = new Date(2018, 0);
const yearsExp = Math.floor(
  (new Date().getTime() - careerStart.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
);

const techTags = [
  "React", "Next.js", "TypeScript", "Node.js", "Redux",
  "MERN", "Azure", "Docker", "Kubernetes",
];

const LINKEDIN_URL = "https://www.linkedin.com/in/prasanth-raji-17a395108/";
const CV_URL = "/Prasanth_Raji_CV.pdf";

const translations = {
  en: {
    available: "Available for new opportunities",
    subtitle: `Full Stack Developer — ${yearsExp}+ Years`,
    greeting: "Hi, I'm ",
    roles: ["Dev Lead @ Core42", "Frontend Architect", "React & Next.js Expert", "Full Stack Developer"],
    bio: "I build frontend systems that scale — from enterprise chat platforms to cloud compliance dashboards. Specialising in React, Next.js, and performance-driven architecture.",
    viewWork: "View My Work",
    downloadCV: "Download CV",
    getInTouch: "Get in Touch",
    github: "GitHub",
    linkedin: "LinkedIn",
  },
  ar: {
    available: "متاح لفرص عمل جديدة",
    subtitle: `مطور متكامل — +${yearsExp} سنوات`,
    greeting: "مرحباً، أنا ",
    roles: ["قائد تطوير @ Core42", "مهندس معماري للواجهات", "خبير React و Next.js", "مطور متكامل"],
    bio: "أبني أنظمة واجهات أمامية قابلة للتوسع — من منصات الدردشة المؤسسية إلى لوحات الامتثال السحابي. متخصص في React و Next.js والهندسة المعمارية عالية الأداء.",
    viewWork: "عرض أعمالي",
    downloadCV: "تحميل السيرة الذاتية",
    getInTouch: "تواصل معي",
    github: "GitHub",
    linkedin: "LinkedIn",
  },
};

function useTypingCycle(words: string[], speed = 75, pause = 1800) {
  const [display, setDisplay] = useState(words[0]);
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(words[0].length);
  const [deleting, setDeleting] = useState(false);
  const prevFirst = useRef(words[0]);

  // Reset when language changes
  useEffect(() => {
    if (prevFirst.current !== words[0]) {
      prevFirst.current = words[0];
      setDisplay(words[0]);
      setWordIdx(0);
      setCharIdx(words[0].length);
      setDeleting(false);
    }
  }, [words]);

  useEffect(() => {
    const current = words[wordIdx];
    const delay = deleting
      ? speed / 2
      : charIdx === current.length
      ? pause
      : speed;

    const t = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setDisplay(current.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setDisplay(current.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      } else {
        setDeleting(false);
        const next = (wordIdx + 1) % words.length;
        setWordIdx(next);
        setCharIdx(0);
        setDisplay("");
      }
    }, delay);

    return () => clearTimeout(t);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

export function Hero() {
  const { lang } = useLanguage();
  const tx = translations[lang];
  const role = useTypingCycle(tx.roles);

  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] flex-col justify-center gap-8 py-20"
    >
      {/* Glow blobs */}
      <div className="glow-blob pointer-events-none absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-3xl" />
      <div className="glow-blob-alt pointer-events-none absolute -bottom-40 -right-32 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-3xl" />

      <div className="hero-inner animate-fade-in-up relative z-10 flex flex-col-reverse items-center gap-12 md:flex-row md:items-center md:justify-between">
        {/* ── Left: text content ── */}
        <div className="flex flex-col gap-6 md:max-w-lg">
          {/* Available badge */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-semibold text-emerald-400 tracking-wide">
              {tx.available}
            </span>
          </div>

          <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
            {tx.subtitle}
          </p>

          <h1 className="text-5xl font-black tracking-tight leading-tight sm:text-6xl">
            <span className="text-slate-100">{tx.greeting}</span>
            <span className="gradient-text">Prasanth Raji</span>
          </h1>

          {/* Typing role */}
          <p className="text-lg font-semibold text-slate-300 min-h-[1.75rem]">
            {role}
            <span className="typing-cursor" />
          </p>

          <p className="text-sm leading-relaxed text-slate-400">{tx.bio}</p>

          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">{tx.viewWork}</a>
            <a href={CV_URL} download className="btn-primary btn-cv">{tx.downloadCV}</a>
            <a href="#contact" className="btn-outline">{tx.getInTouch}</a>
            <a href="https://github.com/Prasanth301993" target="_blank" rel="noreferrer" className="btn-outline">{tx.github}</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="btn-outline">{tx.linkedin}</a>
          </div>

          <div className="flex flex-wrap gap-2">
            {techTags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        </div>

        {/* ── Right: avatar photo ── */}
        <div className="avatar-ring shrink-0">
          <div className="avatar-inner overflow-hidden">
            <Image
              src="/profile_pic.jpg"
              alt="Prasanth Raji"
              width={174}
              height={174}
              className="h-full w-full rounded-full object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

