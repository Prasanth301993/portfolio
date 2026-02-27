"use client";

import { useState, useEffect } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "./LanguageProvider";

const NAV_KEYS = ["about", "skills", "experience", "projects", "contact"] as const;

const navLabels: Record<"en" | "ar", Record<string, string>> = {
  en: { about: "About", skills: "Skills", experience: "Experience", projects: "Projects", contact: "Contact" },
  ar: { about: "عني", skills: "مهارات", experience: "خبرات", projects: "مشاريع", contact: "تواصل" },
};

export function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const { lang } = useLanguage();
  const labels = navLabels[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_KEYS.map((key) =>
      document.getElementById(key)
    ).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-white/10 nav-header ${
        scrolled ? "nav-header--scrolled" : ""
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <span className="gradient-text text-base font-bold tracking-tight">Prasanth Raji</span>

        {/* Desktop nav */}
        <ul className="hidden gap-6 sm:flex items-center">
          {NAV_KEYS.map((key) => (
            <li key={key}>
              <a
                href={`#${key}`}
                className={`nav-link${active === key ? " nav-link-active" : ""}`}
              >
                {labels[key]}
              </a>
            </li>
          ))}
          <li><LanguageToggle /></li>
          <li><ThemeToggle /></li>
        </ul>

        {/* Mobile hamburger */}
        <div className="flex items-center gap-2 sm:hidden">
          <LanguageToggle />
          <ThemeToggle />
          <button
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex flex-col gap-1.5 p-2 focus-visible:outline-none"
          >
          <span
            className={`block h-0.5 w-6 rounded-full bg-slate-300 transition-all duration-300 origin-center ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 rounded-full bg-slate-300 transition-all duration-300 ${
              open ? "opacity-0 scale-x-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 rounded-full bg-slate-300 transition-all duration-300 origin-center ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <div
        className={`overflow-hidden transition-all duration-300 sm:hidden ${
          open ? "max-h-64 border-b border-white/10" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col nav-dropdown px-6 pb-4 pt-2 gap-1">
          {NAV_KEYS.map((key) => (
            <li key={key}>
              <a
                href={`#${key}`}
                onClick={close}
                className={`block py-2.5 text-sm font-medium transition-colors ${
                  active === key
                    ? "text-blue-400"
                    : "text-slate-300 hover:text-blue-400"
                }`}
              >
                {labels[key]}
              </a>
            </li>
          ))}
          <li className="flex items-center gap-3 pt-2 border-t border-white/10 mt-1">
            <LanguageToggle />
            <ThemeToggle />
          </li>
        </ul>
      </div>
    </header>
  );
}
