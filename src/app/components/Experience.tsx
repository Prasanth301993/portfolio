"use client";

import { useLanguage } from "./LanguageProvider";

const rolesEn = [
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

const rolesAr = [
  {
    title: "\u0642\u0627\u0626\u062f \u0627\u0644\u062a\u0637\u0648\u064a\u0631 \u2014 \u0648\u0627\u062c\u0647\u0627\u062a \u0623\u0645\u0627\u0645\u064a\u0629",
    company: "Core42",
    period: "\u064a\u0648\u0644\u064a\u0648 2024 \u2013 \u062d\u062a\u0649 \u0627\u0644\u0622\u0646",
    summary: "\u0642\u064a\u0627\u062f\u0629 \u062a\u0637\u0648\u064a\u0631 \u0627\u0644\u0648\u0627\u062c\u0647\u0627\u062a \u0627\u0644\u0623\u0645\u0627\u0645\u064a\u0629 \u0639\u0628\u0631 Compass Portal Web \u0648 Compass Chat Enterprise (\u0648\u064a\u0628 \u0648\u0645\u0648\u0628\u0627\u064a\u0644) \u0648 Signature Cloud.",
    bullets: [
      "Compass Portal Web \u0642\u064a\u0627\u062f\u0629 \u062a\u0637\u0648\u064a\u0631 \u0648\u0627\u062a\u062e\u0627\u0630 \u0642\u0631\u0627\u0631\u0627\u062a \u0627\u0644\u0647\u0646\u062f\u0633\u0629 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064a\u0629.",
      "Compass Chat Enterprise \u0628\u0646\u0627\u0621 \u0648\u0635\u064a\u0627\u0646\u0629 \u0639\u0628\u0631 \u0645\u0646\u0635\u0627\u062a \u0627\u0644\u0648\u064a\u0628 \u0648\u0627\u0644\u0645\u0648\u0628\u0627\u064a\u0644.",
      "Signature Cloud \u0627\u0644\u0645\u0633\u0627\u0647\u0645\u0629 \u0641\u064a \u0627\u0644\u0648\u0627\u062c\u0647\u0629 \u0627\u0644\u0623\u0645\u0627\u0645\u064a\u0629 \u0644\u0636\u0645\u0627\u0646 \u0627\u0644\u0627\u062a\u0633\u0627\u0642 \u0648\u0627\u0644\u0623\u062f\u0627\u0621.",
      "\u0625\u0631\u0634\u0627\u062f \u0623\u0639\u0636\u0627\u0621 \u0627\u0644\u0641\u0631\u064a\u0642 \u0648\u0625\u062c\u0631\u0627\u0621 \u0645\u0631\u0627\u062c\u0639\u0627\u062a \u0627\u0644\u0643\u0648\u062f \u0648\u0625\u0631\u0633\u0627\u0621 \u0645\u0639\u0627\u064a\u064a\u0631 \u0627\u0644\u0648\u0627\u062c\u0647\u0627\u062a.",
    ],
  },
  {
    title: "\u0645\u0637\u0648\u0651\u0631 \u0648\u0627\u062c\u0647\u0627\u062a \u0623\u0645\u0627\u0645\u064a\u0629",
    company: "Experts Plus / G42 Cloud",
    period: "\u062f\u064a\u0633\u0645\u0628\u0631 2023 \u2013 \u064a\u0648\u0644\u064a\u0648 2024",
    summary: "\u0627\u0644\u0639\u0645\u0644 \u0639\u0644\u0649 \u0645\u0646\u0635\u0629 \u0644\u0625\u062f\u0627\u0631\u0629 \u0627\u0644\u0633\u064a\u0627\u062f\u0629 \u0639\u0644\u0649 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a \u0648\u0636\u0645\u0627\u0646 \u0627\u0644\u0627\u0645\u062a\u062b\u0627\u0644 \u0639\u0628\u0631 \u0628\u064a\u0626\u0627\u062a \u0627\u0644\u0633\u062d\u0627\u0628 \u0627\u0644\u0645\u062a\u0646\u0648\u0639\u0629.",
    bullets: [
      "\u062a\u0637\u0648\u064a\u0631 \u0648\u062d\u062f\u0627\u062a \u0627\u0644\u0648\u0627\u062c\u0647\u0629 \u0644\u0644\u0648\u062d\u0627\u062a \u0627\u0644\u0627\u0645\u062a\u062b\u0627\u0644 \u0627\u0644\u0633\u062d\u0627\u0628\u064a\u0629.",
      "\u0627\u0644\u062a\u0639\u0627\u0648\u0646 \u0645\u0639 \u0641\u0631\u0642 \u0645\u062a\u0639\u062f\u062f\u0629 \u0627\u0644\u062a\u062e\u0635\u0635\u0627\u062a \u0644\u0645\u0648\u0627\u0626\u0645\u0629 \u062a\u062c\u0631\u0628\u0629 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645 \u0645\u0639 \u0627\u0644\u0645\u062a\u0637\u0644\u0628\u0627\u062a \u0627\u0644\u062a\u0646\u0638\u064a\u0645\u064a\u0629.",
      "\u0628\u0646\u0627\u0621 \u0645\u0643\u062a\u0628\u0627\u062a \u0645\u0643\u0648\u0646\u0627\u062a \u0642\u0627\u0628\u0644\u0629 \u0644\u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0627\u0633\u062a\u062e\u062f\u0627\u0645.",
    ],
  },
  {
    title: "\u0645\u0637\u0648\u0651\u0631 \u0628\u0631\u0645\u062c\u064a\u0627\u062a \u0623\u0648\u0644",
    company: "Outstager / Dubai Technologies",
    period: "\u0645\u0627\u0631\u0633 2021 \u2013 \u062f\u064a\u0633\u0645\u0628\u0631 2023",
    summary: "\u0627\u0644\u0639\u0645\u0644 \u0639\u0644\u0649 \u0646\u0638\u0627\u0645 \u0645\u062a\u0643\u0627\u0645\u0644 \u0644\u0625\u062f\u0627\u0631\u0629 \u0627\u0644\u0623\u0633\u0637\u0648\u0644 \u0645\u0639 \u062a\u062a\u0628\u0639 \u0627\u0644\u0645\u0631\u0643\u0628\u0627\u062a \u0648\u0645\u0631\u0627\u0642\u0628\u062a\u0647\u0627\u060c \u0645\u0639 \u0627\u0644\u0641\u0648\u0632 \u0628\u062c\u0627\u0626\u0632\u0629 \u0623\u0641\u0636\u0644 \u0645\u0637\u0648\u0651\u0631 \u0631\u0626\u064a\u0633\u064a.",
    bullets: [
      "\u0628\u0646\u0627\u0621 \u0645\u0643\u0648\u0646\u0627\u062a \u0627\u0644\u0646\u0645\u0627\u0630\u062c \u0627\u0644\u0623\u0633\u0627\u0633\u064a\u0629 \u0648\u0645\u0643\u062a\u0628\u0629 \u062e\u0631\u0627\u0626\u0637 \u0645\u062e\u0635\u0635\u0629 \u0648\u0645\u062d\u0631\u0643 \u0646\u0645\u0627\u0630\u062c \u062f\u064a\u0646\u0627\u0645\u064a\u0643\u064a.",
      "\u062a\u0637\u0648\u064a\u0631 \u0645\u064a\u0632\u0627\u062a \u062a\u062a\u0628\u0639 \u0627\u0644\u0645\u0631\u0643\u0628\u0627\u062a \u0648\u0645\u0631\u0627\u0642\u0628\u062a\u0647\u0627 \u0628\u062a\u062d\u062f\u064a\u062b\u0627\u062a \u0641\u0648\u0631\u064a\u0629.",
      "\u0625\u0639\u0627\u062f\u0629 \u0627\u0633\u062a\u062e\u062f\u0627\u0645 \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062a \u0627\u0644\u0645\u0639\u064a\u0627\u0631\u064a\u0629 \u0639\u0628\u0631 \u0627\u0644\u0645\u0646\u0635\u0629.",
      "\u0627\u0644\u0641\u0648\u0632 \u0628\u062c\u0627\u0626\u0632\u0629 \u0623\u0641\u0636\u0644 \u0645\u0637\u0648\u0651\u0631 \u0631\u0626\u064a\u0633\u064a \u0644\u0644\u0623\u062f\u0627\u0621 \u0627\u0644\u0645\u062a\u0645\u064a\u0632.",
    ],
  },
  {
    title: "\u0645\u0647\u0646\u062f\u0633 \u0648\u0627\u062c\u0647\u0627\u062a \u0645\u0628\u062a\u062f\u0626",
    company: "Innive Business Solution",
    period: "\u062f\u064a\u0633\u0645\u0628\u0631 2018 \u2013 \u0645\u0627\u0631\u0633 2021",
    summary: "\u0627\u0644\u0645\u0633\u0627\u0647\u0645\u0629 \u0641\u064a \u0645\u0646\u0635\u0629 \u062a\u062d\u0644\u064a\u0644\u0627\u062a \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a \u0644\u0646\u0638\u0627\u0645 K-12 \u0644\u0644\u0645\u062f\u0627\u0631\u0633.",
    bullets: [
      "\u062a\u0637\u0648\u064a\u0631 \u0644\u0648\u062d\u0627\u062a \u062a\u062d\u0644\u064a\u0644 \u0628\u064a\u0627\u0646\u0627\u062a \u062a\u0641\u0627\u0639\u0644\u064a\u0629 \u0644\u0645\u0642\u0627\u064a\u064a\u0633 \u0627\u0644\u0623\u062f\u0627\u0621 \u0627\u0644\u0645\u062f\u0631\u0633\u064a.",
      "\u0628\u0646\u0627\u0621 \u0645\u0643\u0648\u0646\u0627\u062a \u0648\u0627\u062c\u0647\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0627\u0633\u062a\u062e\u062f\u0627\u0645 \u0639\u0628\u0631 \u0623\u062f\u0648\u0627\u0631 \u0645\u0633\u062a\u062e\u062f\u0645 \u0645\u062a\u0639\u062f\u062f\u0629.",
      "\u0627\u0644\u062a\u0643\u0627\u0645\u0644 \u0645\u0639 \u0641\u0631\u0642 \u0627\u0644\u062e\u0644\u0641\u064a\u0629 \u0644\u062a\u062d\u0633\u064a\u0646 \u0623\u062f\u0627\u0621 \u0639\u0631\u0636 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a.",
    ],
  },
  {
    title: "\u0645\u0647\u0646\u062f\u0633 \u0628\u0631\u0645\u062c\u064a\u0627\u062a \u0645\u062a\u062f\u0631\u0651\u0628",
    company: "Innive Inc (Remote)",
    period: "\u0623\u063a\u0633\u0637\u0633 2018 \u2013 \u0646\u0648\u0641\u0645\u0628\u0631 2018",
    summary: "\u0627\u0643\u062a\u0633\u0627\u0628 \u0645\u0647\u0627\u0631\u0627\u062a \u062a\u0637\u0648\u064a\u0631 \u0627\u0644\u0648\u0627\u062c\u0647\u0627\u062a \u0627\u0644\u064a\u0633\u0627\u0633\u064a\u0629 \u0641\u064a \u0645\u0646\u0635\u0629 K-12.",
    bullets: [
      "\u062a\u0637\u0648\u064a\u0631 \u0645\u0643\u0648\u0646\u0627\u062a \u0648\u0645\u064a\u0632\u0627\u062a \u0627\u0644\u0648\u0627\u062c\u0647\u0629 \u062a\u062d\u062a \u0625\u0634\u0631\u0627\u0641 \u0645\u0647\u0646\u062f\u0633\u064a\u0646 \u0623\u0643\u0628\u0631.",
      "\u0627\u0643\u062a\u0633\u0627\u0628 \u062e\u0628\u0631\u0629 \u0639\u0645\u0644\u064a\u0629 \u0628 JavaScript \u0648 React \u0648\u0627\u0644\u062a\u0635\u0645\u064a\u0645 \u0627\u0644\u0645\u062a\u062c\u0627\u0648\u0628.",
    ],
  },
  {
    title: "\u0645\u0633\u0627\u0639\u062f \u062a\u0642\u0646\u064a",
    company: "Novotel Ibis Chennai OMR",
    period: "\u064a\u0646\u0627\u064a\u0631 2018 \u2013 \u0623\u063a\u0633\u0637\u0633 2018",
    summary: "\u062a\u0642\u062f\u064a\u0645 \u0627\u0644\u062f\u0639\u0645 \u0627\u0644\u062a\u0642\u0646\u064a \u0641\u064a \u0628\u064a\u0626\u0629 \u0636\u064a\u0627\u0641\u0629 \u0639\u0627\u0644\u064a\u0629 \u0627\u0644\u062d\u062c\u0645.",
    bullets: [
      "\u062a\u0642\u062f\u064a\u0645 \u0627\u0644\u062f\u0639\u0645 \u0627\u0644\u062a\u0642\u0646\u064a \u0639\u0628\u0631 \u0639\u0645\u0644\u064a\u0627\u062a \u0627\u0644\u0641\u0646\u062f\u0642.",
      "\u0627\u0644\u062a\u0646\u0633\u064a\u0642 \u0645\u0639 \u0627\u0644\u0641\u0631\u0642 \u0644\u0636\u0645\u0627\u0646 \u0633\u0644\u0627\u0633\u0629 \u0627\u0644\u0639\u0645\u0644\u064a\u0627\u062a \u0627\u0644\u064a\u0648\u0645\u064a\u0629.",
    ],
  },
];

const sectionLabels = {
  en: { overline: "Career", heading: "Work Experience" },
  ar: { overline: "\u0627\u0644\u0645\u0633\u064a\u0631\u0629", heading: "\u0627\u0644\u062e\u0628\u0631\u0629 \u0627\u0644\u0645\u0647\u0646\u064a\u0629" },
};

export function Experience() {
  const { lang } = useLanguage();
  const roles = lang === "ar" ? rolesAr : rolesEn;
  const labels = sectionLabels[lang];

  return (
    <section id="experience" className="py-20 space-y-12 reveal">
      <div className="text-center space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">{labels.overline}</p>
        <h2 className="gradient-text text-4xl font-bold sm:text-5xl">{labels.heading}</h2>
      </div>

      <ol className="relative border-l border-white/10 timeline-list">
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
