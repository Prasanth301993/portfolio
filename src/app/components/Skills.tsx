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
  return (
    <section id="skills" className="py-20 space-y-12">
      <div className="text-center space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">Expertise</p>
        <h2 className="gradient-text text-4xl font-bold sm:text-5xl">Technical Skills</h2>
      </div>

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
                      style={{ width: `${skill.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {["Jest","Enzyme","React Testing Library","AJAX","Lodash","Webpack","Rollup","Microbundle","Angular","Spring Boot","ELK","GIT","JIRA","Agile"].map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
    </section>
  );
}
