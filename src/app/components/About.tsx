const careerStart = new Date(2018, 0); // January 2018
const yearsExp = Math.floor(
  (new Date().getTime() - careerStart.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
);

const stats = [
  { value: `${yearsExp}+`, label: "Years Experience" },
  { value: "15+",          label: "Projects Delivered" },
  { value: "5",            label: "Companies" },
  { value: "🏆",           label: "Best Dev Award" },
];

export function About() {
  return (
    <section id="about" className="py-20 space-y-12 reveal">
      <div className="text-center space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">About Me</p>
        <h2 className="gradient-text text-4xl font-bold sm:text-5xl">Who I Am</h2>
      </div>

      <div className="grid gap-10 md:grid-cols-2 items-start">
        <div className="space-y-4 text-sm leading-relaxed text-slate-400">
          <p>
            Hi, I&apos;m Prasanth &mdash; a Full Stack Developer with{" "}
            <span className="font-semibold text-blue-400">{yearsExp}+ years</span> of
            experience building high-quality web applications. I have worked across
            cloud compliance platforms, fleet management systems, enterprise chat
            products, and K-12 data analytics.
          </p>
          <p>
            I specialise in modern JavaScript ecosystems &mdash; React, Next.js,
            TypeScript, Node.js &mdash; with a strong command of UI architecture,
            reusable component design, and application performance optimisation.
          </p>
          <p>
            Currently serving as{" "}
            <span className="font-semibold text-violet-400">Dev Lead at Core42</span>, leading frontend teams across
            Compass Portal Web, Compass Chat Enterprise, and Signature Cloud.
          </p>
          <ul className="space-y-1 text-xs">
            <li><span className="text-slate-500">Location:</span> Abu Dhabi, UAE / Chennai, India</li>
            <li><span className="text-slate-500">Education:</span> B.E. Electrical Engineering, Anna University</li>
            <li><span className="text-slate-500">Languages:</span> English, Tamil</li>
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
