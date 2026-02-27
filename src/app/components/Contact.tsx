const LINKEDIN_URL = "https://www.linkedin.com/in/prasanth-raji-17a395108/";

const links = [
  { label: "Email me",      href: "mailto:shaneprashanth@gmail.com",                          primary: true },
  { label: "LinkedIn",      href: LINKEDIN_URL,                                                primary: true },
  { label: "GitHub",        href: "https://github.com/Prasanth301993",                         primary: false },
  { label: "Stack Overflow",href: "https://stackoverflow.com/users/16376982/prashanth-shane",  primary: false },
];

export function Contact() {
  return (
    <section id="contact" className="py-20 reveal">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-blue-500/10 via-violet-500/10 to-pink-500/10 p-10 text-center">
        {/* Glow blobs */}
        <div className="pointer-events-none absolute top-0 left-1/4 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative z-10 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">Get In Touch</p>
          <h2 className="text-3xl font-bold sm:text-5xl">
            <span className="text-slate-100">Let&apos;s Build Something </span>
            <span className="gradient-text">Amazing</span>
          </h2>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-slate-400">
            Open to frontend / full stack roles, technical leadership opportunities,
            and select consulting engagements. Based in Abu Dhabi, UAE.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {links.map((l) =>
              l.primary ? (
                <a key={l.label} href={l.href} className="btn-primary">
                  {l.label}
                </a>
              ) : (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  {l.label}
                </a>
              )
            )}
          </div>

          <div className="space-y-1 text-xs text-slate-500">
            <p>shaneprashanth@gmail.com</p>
            <p>Abu Dhabi, UAE / Chennai, India</p>
          </div>
        </div>
      </div>
    </section>
  );
}
