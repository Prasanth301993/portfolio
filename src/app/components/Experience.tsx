const roles = [
  {
    title: "Dev Lead — Developer Frontend",
    company: "Core42",
    period: "Jul 2024 – Present",
    summary:
      "Leading frontend development as a Dev Lead, working across Compass Portal Web, Compass Chat Enterprise (web and mobile), and Signature Cloud.",
    bullets: [
      "Led frontend development for Compass Portal Web, driving architecture decisions and delivery.",
      "Built and maintained Compass Chat Enterprise across web and mobile platforms.",
      "Contributed to Signature Cloud frontend, ensuring consistency and performance across products.",
      "Mentored team members, conducted code reviews, and established frontend standards.",
    ],
  },
  {
    title: "Developer Frontend",
    company: "Experts Plus Recruitment Services (G42 Cloud)",
    period: "Dec 2023 – Jul 2024",
    summary:
      "Worked on a platform to manage data sovereignty concerns and ensure compliance across diverse cloud environments and regulatory jurisdictions.",
    bullets: [
      "Developed frontend modules for cloud compliance and data governance dashboards.",
      "Collaborated with cross-functional teams to align UX with complex regulatory requirements.",
      "Built reusable component libraries to accelerate feature delivery across the platform.",
    ],
  },
  {
    title: "Senior Software Developer",
    company: "Outstager Consultancy Service Pvt Ltd (Dubai Technologies)",
    period: "Mar 2021 – Dec 2023",
    summary:
      "Worked on a consolidated fleet management system featuring vehicle tracking and monitoring, earning the Best Lead Developer award for outstanding performance.",
    bullets: [
      "Built core form components, a custom map library, and a dynamic form engine similar to Form.IO.",
      "Developed vehicle tracking and monitoring features with real-time data updates.",
      "Reused modular components across the platform to accelerate delivery and maintain consistency.",
      "Won the Best Lead Developer award for best performance in the organisation.",
    ],
  },
  {
    title: "UI Junior Engineer",
    company: "Innive Business Solution Pvt Ltd",
    period: "Dec 2018 – Mar 2021",
    summary:
      "Contributed to a K-12 school district analytics platform covering complete data analytics and visualisation for schools, executives, principals, teachers, and students.",
    bullets: [
      "Developed interactive data visualisation dashboards for school performance metrics.",
      "Built reusable UI components for analytics views consumed across multiple user roles.",
      "Collaborated with backend teams to integrate REST APIs and improve data rendering performance.",
    ],
  },
  {
    title: "Trainee Software Engineer",
    company: "Innive Inc (Remote)",
    period: "Aug 2018 – Nov 2018",
    summary:
      "Completed foundational training contributing to the same K-12 analytics platform with a focus on frontend development fundamentals.",
    bullets: [
      "Developed UI components and features under senior engineer mentorship.",
      "Gained hands-on experience with JavaScript, React, and responsive design.",
    ],
  },
  {
    title: "Technical Associate",
    company: "Novotel Ibis Chennai OMR",
    period: "Jan 2018 – Aug 2018",
    summary:
      "Worked as a Technical Associate at Novotel Ibis Chennai OMR, providing technical support in a high-volume hospitality environment.",
    bullets: [
      "Provided technical support and assistance across hotel operations.",
      "Coordinated with teams to ensure smooth day-to-day technical operations.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 space-y-12 reveal">
      <div className="text-center space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">Career</p>
        <h2 className="gradient-text text-4xl font-bold sm:text-5xl">Work Experience</h2>
      </div>

      <ol className="relative border-l border-white/10">
        {roles.map((role) => (
          <li key={role.title + role.company} className="pl-12 pb-10 last:pb-0">
            <span className="timeline-dot mt-1.5" />
              <article className="glass-card p-5">
              <header className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-100">{role.title}</h3>
                  <p className="text-xs text-blue-400">{role.company}</p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-400 shrink-0 self-start">
                  {role.period}
                </span>
              </header>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">{role.summary}</p>
              <ul className="mt-3 space-y-1.5">
                {role.bullets.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-slate-500">
                    <span className="mt-0.5 shrink-0 text-blue-500">&#x25B9;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
