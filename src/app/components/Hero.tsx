const careerStart = new Date(2018, 0); // January 2018
const yearsExp = Math.floor(
  (new Date().getTime() - careerStart.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
);

const techTags = [
  "React", "Next.js", "TypeScript", "Node.js", "Redux",
  "MERN", "Azure", "Docker", "Kubernetes",
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] flex-col justify-center gap-8 py-20"
    >
      {/* Glow blobs */}
      <div className="glow-blob pointer-events-none absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-3xl" />
      <div className="glow-blob-alt pointer-events-none absolute -bottom-40 -right-32 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-3xl" />

      <div className="animate-fade-in-up relative z-10 flex flex-col gap-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
          Full Stack Developer &mdash; {yearsExp}+ Years
        </p>

        <h1 className="text-5xl font-black tracking-tight leading-tight sm:text-7xl">
          <span className="text-slate-100">Hi, I&apos;m </span>
          <span className="gradient-text">Prasanth Raji</span>
        </h1>

        <p className="max-w-lg text-sm leading-relaxed text-slate-400">
          Crafting exceptional digital experiences with modern web technologies.
          Expert in frontend architecture, performance optimisation, and
          delivering scalable, production-ready applications.
        </p>

        <div className="flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="#contact" className="btn-outline">Get in Touch</a>
          <a
            href="https://github.com/Prasanth301993"
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            GitHub
          </a>
        </div>

        <div className="flex flex-wrap gap-2">
          {techTags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
