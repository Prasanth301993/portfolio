"use client";

import { useEffect, useRef } from "react";

const skillGroups = [
  {
    icon: "🎨",
    title: "Frontend Development",
    skills: [
      { name: "React & Next.js",     pct: 95 },
      { name: "TypeScript / ES6+",   pct: 92 },
      { name: "CSS3 / SASS / Tailwind", pct: 90 },
      { name: "Redux & React Hooks", pct: 90 },
    ],
  },
  {
    icon: "⚡",
    title: "UI Libraries & Design",
    skills: [
      { name: "Material UI",   pct: 88 },
      { name: "Ant Design",    pct: 85 },
      { name: "Bootstrap",     pct: 88 },
      { name: "Responsive Design", pct: 95 },
    ],
  },
  {
    icon: "🚀",
    title: "Backend & APIs",
    skills: [
      { name: "Node.js / Express", pct: 82 },
      { name: "REST APIs",         pct: 88 },
      { name: "MERN Stack",        pct: 85 },
      { name: "MongoDB / MySQL",   pct: 78 },
    ],
  },
  {
    icon: "☁️",
    title: "DevOps & Cloud",
    skills: [
      { name: "Azure",      pct: 80 },
      { name: "Docker",     pct: 75 },
      { name: "Kubernetes", pct: 70 },
      { name: "GCP",        pct: 65 },
    ],
  },
];

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const bars = section.querySelectorAll<HTMLElement>(".skill-bar");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            bars.forEach((bar) => {
              bar.style.width = bar.dataset.width ?? "0%";
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="py-20 space-y-12 reveal">
      <div className="text-center space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">Expertise</p>
        <h2 className="gradient-text text-4xl font-bold sm:text-5xl">Technical Skills</h2>
      </div>

      {/* ── Unified tech tag cloud ── */}
      <div className="glass-card p-6 space-y-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">All Technologies</p>
        <div className="space-y-4">
          {[
            {
              label: "Core Stack",
              tags: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Node.js", "Redux", "React Hooks", "MERN"],
            },
            {
              label: "UI & Styling",
              tags: ["Tailwind CSS", "Material UI", "Ant Design", "Bootstrap", "CSS3 / SASS", "Responsive Design"],
            },
            {
              label: "Backend & Data",
              tags: ["Express", "REST APIs", "MongoDB", "MySQL", "AJAX", "Lodash"],
            },
            {
              label: "Cloud & DevOps",
              tags: ["Azure", "Docker", "Kubernetes", "GCP", "ELK"],
            },
            {
              label: "Testing",
              tags: ["Jest", "Enzyme", "React Testing Library"],
            },
            {
              label: "Build & Tooling",
              tags: ["Webpack", "Rollup", "Microbundle", "GIT"],
            },
            {
              label: "Workflow",
              tags: ["Angular", "Spring Boot", "JIRA", "Agile"],
            },
          ].map(({ label, tags }) => (
            <div key={label} className="flex flex-wrap items-center gap-2">
              <span className="w-28 shrink-0 text-xs text-slate-600">{label}</span>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Proficiency bars ── */}
      <div className="grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title} className="glass-card p-6 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-300">{group.title}</span>
              <span className="text-base">{group.icon}</span>
            </div>
            <div className="space-y-4">
              {group.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-1.5 flex justify-between">
                    <span className="text-xs text-slate-400">{skill.name}</span>
                    <span className="text-xs text-slate-500">{skill.pct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10">
                    <div
                      className="skill-bar h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                      style={{ width: "0%", transition: "width 1.1s cubic-bezier(0.4,0,0.2,1)" }}
                      data-width={`${skill.pct}%`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

