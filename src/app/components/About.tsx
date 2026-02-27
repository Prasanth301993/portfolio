"use client";

import { useLanguage } from "./LanguageProvider";

const careerStart = new Date(2018, 0);
const yearsExp = Math.floor(
  (new Date().getTime() - careerStart.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
);

const statValues = [`${yearsExp}+`, "15+", "5", "🏆"];

const translations = {
  en: {
    overline: "About Me",
    heading: "Who I Am",
    p1a: "Hi, I\u2019m Prasanth \u2014 a Full Stack Developer with\u00a0",
    p1b: `${yearsExp}+ years`,
    p1c: "\u00a0of experience building high-quality web applications. I have worked across cloud compliance platforms, fleet management systems, enterprise chat products, and K-12 data analytics.",
    p2: "I specialise in modern JavaScript ecosystems \u2014 React, Next.js, TypeScript, Node.js \u2014 with a strong command of UI architecture, reusable component design, and application performance optimisation.",
    p3a: "Currently serving as\u00a0",
    p3b: "Dev Lead at Core42",
    p3c: ", leading frontend teams across Compass Portal Web, Compass Chat Enterprise, and Signature Cloud.",
    locLabel: "Location", locVal: "Abu Dhabi, UAE / Chennai, India",
    eduLabel: "Education", eduVal: "B.E. Electrical Engineering, Anna University",
    langLabel: "Languages", langVal: "English, Tamil",
    statLabels: ["Years Experience", "Projects Delivered", "Companies", "Best Dev Award"],
  },
  ar: {
    overline: "\u0639\u0646\u064a",
    heading: "\u0645\u0646 \u0623\u0646\u0627",
    p1a: "\u0645\u0631\u062d\u0628\u0627\u064b\u060c \u0623\u0646\u0627 \u0628\u0631\u0633\u0646\u062a \u2014 \u0645\u0637\u0648\u0651\u0631 \u0645\u062a\u0643\u0627\u0645\u0644 \u0628\u062e\u0628\u0631\u0629\u00a0",
    p1b: `+${yearsExp} \u0633\u0646\u0648\u0627\u062a`,
    p1c: "\u00a0\u0641\u064a \u0628\u0646\u0627\u0621 \u062a\u0637\u0628\u064a\u0642\u0627\u062a \u0648\u064a\u0628 \u0639\u0627\u0644\u064a\u0629 \u0627\u0644\u062c\u0648\u062f\u0629. \u0639\u0645\u0644\u062a \u0641\u064a \u0645\u0646\u0635\u0627\u062a \u0627\u0644\u0627\u0645\u062a\u062b\u0627\u0644 \u0627\u0644\u0633\u062d\u0627\u0628\u064a\u060c \u0648\u0623\u0646\u0638\u0645\u0629 \u0625\u062f\u0627\u0631\u0629 \u0627\u0644\u0623\u0633\u0637\u0648\u0644\u060c \u0648\u0645\u0646\u062a\u062c\u0627\u062a \u0627\u0644\u062f\u0631\u062f\u0634\u0629 \u0627\u0644\u0645\u0624\u0633\u0633\u064a\u0629\u060c \u0648\u062a\u062d\u0644\u064a\u0644\u0627\u062a \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0645\u062f\u0627\u0631\u0633.",
    p2: "\u0623\u062a\u062e\u0635\u0635 \u0641\u064a \u0627\u0644\u0646\u0638\u0627\u0645 \u0627\u0644\u0628\u064a\u0626\u064a \u0627\u0644\u062d\u062f\u064a\u062b \u0644\u0640 JavaScript \u2014 React \u0648 Next.js \u0648 TypeScript \u0648 Node.js \u2014 \u0645\u0639 \u0625\u062a\u0642\u0627\u0646 \u0642\u0648\u064a \u0644\u0647\u0646\u062f\u0633\u0629 \u0627\u0644\u0648\u0627\u062c\u0647\u0627\u062a \u0648\u062a\u0635\u0645\u064a\u0645 \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062a \u0648\u062a\u062d\u0633\u064a\u0646 \u0627\u0644\u0623\u062f\u0627\u0621.",
    p3a: "\u0623\u0634\u063a\u0644 \u062d\u0627\u0644\u064a\u0627\u064b \u0645\u0646\u0635\u0628\u00a0",
    p3b: "\u0642\u0627\u0626\u062f \u0627\u0644\u062a\u0637\u0648\u064a\u0631 \u0641\u064a Core42",
    p3c: "\u060c \u0623\u0642\u0648\u062f \u0641\u0631\u0642 \u0627\u0644\u0648\u0627\u062c\u0647\u0627\u062a \u0641\u064a Compass Portal Web \u0648 Compass Chat Enterprise \u0648 Signature Cloud.",
    locLabel: "\u0627\u0644\u0645\u0648\u0642\u0639", locVal: "\u0623\u0628\u0648\u0638\u0628\u064a\u060c \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062a / \u062a\u0634\u064a\u0646\u0627\u064a\u060c \u0627\u0644\u0647\u0646\u062f",
    eduLabel: "\u0627\u0644\u062a\u0639\u0644\u064a\u0645", eduVal: "\u0628\u0643\u0627\u0644\u0648\u0631\u064a\u0648\u0633 \u0647\u0646\u062f\u0633\u0629 \u0643\u0647\u0631\u0628\u0627\u0626\u064a\u0629\u060c \u062c\u0627\u0645\u0639\u0629 \u0622\u0646\u0627",
    langLabel: "\u0627\u0644\u0644\u063a\u0627\u062a", langVal: "\u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629\u060c \u0627\u0644\u062a\u0627\u0645\u064a\u0644\u064a\u0629",
    statLabels: ["\u0633\u0646\u0648\u0627\u062a \u0627\u0644\u062e\u0628\u0631\u0629", "\u0645\u0634\u0631\u0648\u0639 \u0645\u064f\u0646\u062c\u0632", "\u0634\u0631\u0643\u0629", "\u062c\u0627\u0626\u0632\u0629 \u0623\u0641\u0636\u0644 \u0645\u0637\u0648\u0651\u0631"],
  },
};

export function About() {
  const { lang } = useLanguage();
  const tx = translations[lang];
  const stats = statValues.map((value, i) => ({ value, label: tx.statLabels[i] }));

  return (
    <section id="about" className="py-20 space-y-12 reveal">
      <div className="text-center space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">{tx.overline}</p>
        <h2 className="gradient-text text-4xl font-bold sm:text-5xl">{tx.heading}</h2>
      </div>

      <div className="grid gap-10 md:grid-cols-2 items-start">
        <div className="space-y-4 text-sm leading-relaxed text-slate-400">
          <p>
            {tx.p1a}
            <span className="font-semibold text-blue-400">{tx.p1b}</span>
            {tx.p1c}
          </p>
          <p>{tx.p2}</p>
          <p>
            {tx.p3a}
            <span className="font-semibold text-violet-400">{tx.p3b}</span>
            {tx.p3c}
          </p>
          <ul className="space-y-1 text-xs">
            <li><span className="text-slate-500">{tx.locLabel}:</span> {tx.locVal}</li>
            <li><span className="text-slate-500">{tx.eduLabel}:</span> {tx.eduVal}</li>
            <li><span className="text-slate-500">{tx.langLabel}:</span> {tx.langVal}</li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <p className="gradient-text text-4xl font-bold">{s.value}</p>
              <p className="mt-2 text-xs text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
