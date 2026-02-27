"use client";

import { useLanguage } from "./LanguageProvider";

const projectsMeta = [
  { name: "Personal Portfolio Website",            liveUrl: "https://prasanth-raji.vercel.app", githubUrl: "https://github.com/Prasanth301993/portfolio", gradient: "linear-gradient(135deg,#3b82f6,#7c3aed)", icon: "🌐", stack: "Next.js 15, TypeScript, Tailwind CSS, React" },
  { name: "Cloud Compliance Platform (G42 Cloud)", liveUrl: null, githubUrl: null, gradient: "linear-gradient(135deg,#06b6d4,#3b82f6)", icon: "☁️", stack: "React, TypeScript, Next.js, Node.js, Azure, REST APIs" },
  { name: "Fleet Management System (Dubai Techs)", liveUrl: null, githubUrl: null, gradient: "linear-gradient(135deg,#7c3aed,#db2777)", icon: "🚗", stack: "React, Redux, TypeScript, Node.js, Map Libraries" },
  { name: "K-12 Analytics Platform (Innive)",      liveUrl: null, githubUrl: null, gradient: "linear-gradient(135deg,#10b981,#0d9488)", icon: "📊", stack: "React, JavaScript (ES6+), CSS3, REST APIs" },
];

const projectsLocale = {
  en: [
    {
      name: "Personal Portfolio Website",
      problem: "Needed a modern, fast, and accessible portfolio to showcase skills and experience to potential employers and collaborators.",
      outcomes: ["Built a fully responsive single-page portfolio with dark/light theme, glassmorphism design system, and smooth animations.", "Achieved 95+ Lighthouse performance score with optimised fonts and minimal JavaScript footprint."],
    },
    {
      name: "Cloud Compliance Platform (G42 Cloud)",
      problem: "Enterprises needed a unified platform to manage data sovereignty and ensure regulatory compliance across diverse cloud environments.",
      outcomes: ["Delivered frontend modules supporting multi-jurisdictional compliance workflows.", "Accelerated feature delivery by building a shared reusable component library."],
    },
    {
      name: "Fleet Management System (Dubai Techs)",
      problem: "Fleet operators required a consolidated platform for real-time vehicle tracking, monitoring, and operational management.",
      outcomes: ["Built core form components, a custom map library, and a dynamic form engine used across the product.", "Reduced development time by establishing a reusable component architecture.", "Recognised with the Best Lead Developer award."],
    },
    {
      name: "K-12 Analytics Platform (Innive)",
      problem: "School district administrators lacked clear visibility into performance data across schools, teachers, and students.",
      outcomes: ["Developed interactive dashboards enabling data-driven decisions across all K-12 stakeholder roles.", "Improved frontend performance and consistency through modular component design."],
    },
  ],
  ar: [
    {
      name: "موقع المحفظة الشخصية",
      problem: "احتجتُ إلى محفظة أعمال حديثة وسريعة وسهلة الوصول لعرض المهارات والخبرات.",
      outcomes: ["بناء محفظة أعمال أحادية الصفحة كاملة الاستجابة بدعم الوضع المضيء والفاتح.", "تحقيق نتيجة Lighthouse أعلى من 95 بتحسين الخطوط وتقليل JavaScript."],
    },
    {
      name: "منصة الامتثال السحابي (G42 Cloud)",
      problem: "احتاجت المؤسسات إلى منصة موحدة لإدارة السيادة على البيانات وضمان الامتثال عبر بيئات سحابية متنوعة.",
      outcomes: ["تسليم وحدات واجهة تدعم سير عمل الامتثال متعدد الاختصاصات.", "بناء مكتبة مكونات مشتركة لتسريع تسليم الميزات."],
    },
    {
      name: "نظام إدارة الأسطول (Dubai Techs)",
      problem: "احتاج مشغلو الأسطول إلى منصة متكاملة لتتبع المركبات ومراقبتها في الوقت الفعلي.",
      outcomes: ["بناء مكونات النماذج ومكتبة خرائط مخصصة ومحرك نماذج ديناميكي.", "تقليص وقت التطوير من خلال هندسة معمارية معيارية.", "الفوز بجائزة أفضل مطوّر رئيسي."],
    },
    {
      name: "منصة تحليلات K-12 (Innive)",
      problem: "كان مديرو المناطق التعليمية يفتقرون إلى رؤية واضحة لبيانات الأداء.",
      outcomes: ["تطوير لوحات تحليل تفاعلية تمكّن من اتخاذ قرارات مبنية على البيانات.", "تحسين الأداء والاتساق من خلال تصميم معياري."],
    },
  ],
};

const sectionLabels = {
  en: { overline: "Work", heading: "Featured Projects", live: "Live", code: "Code" },
  ar: { overline: "\u0623\u0639\u0645\u0627\u0644", heading: "\u0627\u0644\u0645\u0634\u0627\u0631\u064a\u0639 \u0627\u0644\u0645\u0645\u064a\u0632\u0629", live: "\u0645\u0628\u0627\u0634\u0631", code: "\u0643\u0648\u062f" },
};

export function Projects() {
  const { lang } = useLanguage();
  const labels = sectionLabels[lang];
  const projects = projectsMeta.map((meta, i) => ({ ...meta, ...projectsLocale[lang][i] }));

  return (
    <section id="projects" className="py-20 space-y-12 reveal">
      <div className="text-center space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">{labels.overline}</p>

        <h2 className="gradient-text text-4xl font-bold sm:text-5xl">{labels.heading}</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.name}
            className="glass-card group flex flex-col overflow-hidden"
          >
            {/* Gradient banner */}
            <div
              className="flex items-center gap-3 px-5 py-4"
              style={{ background: project.gradient }}
            >
              <span className="text-2xl">{project.icon}</span>
              <div className="flex flex-1 items-start justify-between gap-2">
                <h3 className="text-sm font-bold text-white leading-snug">{project.name}</h3>
                <div className="flex shrink-0 gap-2">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer"
                      className="rounded border border-white/40 bg-white/10 px-2 py-0.5 text-xs font-medium text-white hover:bg-white/20 transition-colors">
                      {labels.live}
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer"
                      className="rounded border border-white/40 bg-white/10 px-2 py-0.5 text-xs font-medium text-white hover:bg-white/20 transition-colors">
                      {labels.code}
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs text-violet-400">{project.stack}</p>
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
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
