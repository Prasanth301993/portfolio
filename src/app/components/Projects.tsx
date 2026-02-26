const projects = [
  {
    name: "Cloud Compliance Platform (G42 Cloud)",
    problem:
      "Enterprises needed a unified platform to manage data sovereignty and ensure regulatory compliance across diverse cloud environments.",
    stack:
      "React, TypeScript, Next.js, Node.js, Azure, REST APIs",
    outcomes: [
      "Delivered frontend modules supporting multi-jurisdictional compliance workflows.",
      "Accelerated feature delivery by building a shared reusable component library.",
    ],
  },
  {
    name: "Fleet Management System (Dubai Technologies)",
    problem:
      "Fleet operators required a consolidated platform for real-time vehicle tracking, monitoring, and operational management.",
    stack: "React, Redux, TypeScript, Node.js, Map Libraries, Form.IO-style Dynamic Forms",
    outcomes: [
      "Built core form components, a custom map library, and a dynamic form engine used across the product.",
      "Reduced development time for new features by establishing a reusable component architecture.",
      "Recognised with the Best Lead Developer award for performance and delivery impact.",
    ],
  },
  {
    name: "K-12 Analytics & Visualisation Platform (Innive)",
    problem:
      "School district administrators lacked clear visibility into performance data across schools, teachers, and students.",
    stack: "React, JavaScript (ES6+), CSS3, REST APIs, Data Visualisation Libraries",
    outcomes: [
      "Developed interactive dashboards enabling data-driven decisions across all K-12 stakeholder roles.",
      "Improved frontend performance and consistency through modular component design.",
    ],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 space-y-12">
      <div className="text-center space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">Work</p>
        <h2 className="gradient-text text-4xl font-bold sm:text-5xl">Featured Projects</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.name}
            className="glass-card group flex flex-col p-5"
          >
            <h3 className="text-sm font-bold text-slate-100 transition-colors group-hover:text-blue-400">{project.name}</h3>
            <p className="mt-1 text-xs text-violet-400">{project.stack}</p>
            <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-400">
              {project.problem}
            </p>
            <ul className="mt-4 space-y-1.5 border-t border-white/5 pt-4">
              {project.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2 text-xs text-slate-500">
                  <span className="mt-0.5 shrink-0 text-violet-400">&#x25B9;</span>
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
