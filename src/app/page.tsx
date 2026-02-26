import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";

export default function Home() {
  return (
    <>
      {/* ── Sticky nav ── */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050b1a]/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="gradient-text text-base font-bold tracking-tight">Prasanth Raji</span>
          <ul className="flex gap-6">
            {["About","Skills","Experience","Projects","Contact"].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* ── Main content ── */}
      <main className="mx-auto max-w-5xl px-6 pb-24">
        <Hero />
        <hr className="section-divider" />
        <About />
        <hr className="section-divider" />
        <Skills />
        <hr className="section-divider" />
        <Experience />
        <hr className="section-divider" />
        <Projects />
        <hr className="section-divider" />
        <Contact />
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-white/10 py-6">
        <p className="text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Prasanth Raji &mdash; Next.js + Tailwind CSS
        </p>
      </footer>
    </>
  );
}
