import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ScrollReveal } from "./components/ScrollReveal";
import { ThemeProvider } from "./components/ThemeProvider";
import { LanguageProvider } from "./components/LanguageProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Prasanth Raji – Senior Software Engineer",
  description:
    "Portfolio of Prasanth Raji, Senior Full-Stack Software Engineer — React, Next.js, TypeScript, Node.js, Azure.",
  keywords: ["Prasanth Raji", "Frontend Developer", "React", "Next.js", "TypeScript", "Full Stack", "Dev Lead", "Abu Dhabi"],
  authors: [{ name: "Prasanth Raji", url: "https://prasanth-raji.vercel.app" }],
  openGraph: {
    title: "Prasanth Raji – Senior Software Engineer",
    description: "I build frontend systems that scale — from enterprise chat platforms to cloud compliance dashboards.",
    url: "https://prasanth-raji.vercel.app",
    siteName: "Prasanth Raji",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prasanth Raji – Senior Software Engineer",
    description: "I build frontend systems that scale — from enterprise chat platforms to cloud compliance dashboards.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <LanguageProvider>
          <ThemeProvider>
            <ScrollReveal />
            {children}
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
