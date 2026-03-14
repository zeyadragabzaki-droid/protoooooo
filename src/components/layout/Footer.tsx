"use client";

import { Github, Linkedin, Mail, Heart, Code2 } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border/50 bg-surface/50">
      {/* Glow accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-40 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute -bottom-40 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          <div>
            <Link href="/" className="flex items-center gap-2.5 group mb-5">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Code2 className="w-5 h-5 text-primary" />
              </div>
              <span className="font-bold text-xl tracking-tight">
                Zeyad<span className="text-primary">.</span>
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Crafting pixel-perfect mobile experiences with cutting-edge technologies and clean architecture.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <h3 className="font-semibold text-foreground mb-5">Quick Links</h3>
            <div className="flex flex-col gap-3 text-center">
              {["About", "Tech Stack", "Projects", "Contact"].map((l) => (
                <Link key={l} href={`#${l.toLowerCase().replace(" ", "")}`} className="text-sm text-muted hover:text-primary transition-colors">
                  {l}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <h3 className="font-semibold text-foreground mb-5">Connect</h3>
            <div className="flex gap-3">
              {[
                { icon: <Github className="w-5 h-5" />, href: "https://github.com/zeyadragabzaki-droid" },
                { icon: <Linkedin className="w-5 h-5" />, href: "https://linkedin.com/in/zeyadragabzaki" },
                { icon: <Mail className="w-5 h-5" />, href: "mailto:zeyadragabzaki@gmail.com" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl glass border border-border/50 hover:border-primary/50 hover:text-primary transition-all duration-300 group"
                >
                  <span className="group-hover:scale-110 inline-block transition-transform">{s.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center text-sm text-muted gap-4">
          <p>© {currentYear} Zeyad Ragab Zaki. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> using Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
