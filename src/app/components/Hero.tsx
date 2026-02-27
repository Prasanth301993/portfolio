"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const careerStart = new Date(2018, 0);
const yearsExp = Math.floor(
  (new Date().getTime() - careerStart.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
);

const techTags = [
  "React", "Next.js", "TypeScript", "Node.js", "Redux",
  "MERN", "Azure", "Docker", "Kubernetes",
];

const ROLES = [
  "Dev Lead @ Core42",
  "Frontend Architect",
  "React & Next.js Expert",
  "Full Stack Developer",
];

const LINKEDIN_URL = "https://www.linkedin.com/in/prasanth-raji-17a395108/";
const CV_URL = "/Prasanth_Raji_CV.pdf"; // ← add your CV to /public/

function useTypingCycle(words: string[], speed = 75, pause = 1800) {
  const [display, setDisplay] = useState(words[0]);
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(words[0].length);
  const [deleting, setDeleting] = useState(false);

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
  const role = useTypingCycle(ROLES);

  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] flex-col justify-center gap-8 py-20"
    >
      {/* Glow blobs */}
      <div className="glow-blob pointer-events-none absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-3xl" />
      <div className="glow-blob-alt pointer-events-none absolute -bottom-40 -right-32 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-3xl" />

      <div className="animate-fade-in-up relative z-10 flex flex-col-reverse items-center gap-12 md:flex-row md:items-center md:justify-between">
        {/* ── Left: text content ── */}
        <div className="flex flex-col gap-6 md:max-w-lg">
          {/* Available badge */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-semibold text-emerald-400 tracking-wide">
              Available for new opportunities
            </span>
          </div>

          <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
            Full Stack Developer &mdash; {yearsExp}+ Years
          </p>

          <h1 className="text-5xl font-black tracking-tight leading-tight sm:text-6xl">
            <span className="text-slate-100">Hi, I&apos;m </span>
            <span className="gradient-text">Prasanth Raji</span>
          </h1>

          {/* Typing role */}
          <p className="text-lg font-semibold text-slate-300 min-h-[1.75rem]">
            {role}
            <span className="typing-cursor" />
          </p>

          <p className="text-sm leading-relaxed text-slate-400">
            I build frontend systems that scale &mdash; from enterprise chat
            platforms to cloud compliance dashboards. Specialising in React,
            Next.js, and performance-driven architecture.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">View My Work</a>
            <a href={CV_URL} download className="btn-primary btn-cv">Download CV</a>
            <a href="#contact" className="btn-outline">Get in Touch</a>
            <a href="https://github.com/Prasanth301993" target="_blank" rel="noreferrer" className="btn-outline">GitHub</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="btn-outline">LinkedIn</a>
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
