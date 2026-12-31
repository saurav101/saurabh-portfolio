"use client";

import { motion } from "framer-motion";
import { Mail, Heart, Code2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { personalInfo, navLinks } from "@/lib/data";

export default function Footer() {
  const scrollToSection = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg animated-border p-0.5">
                <div className="w-full h-full rounded-[6px] bg-[var(--card)] flex items-center justify-center">
                  <Code2 size={16} className="text-[var(--primary)]" />
                </div>
              </div>
              <span className="font-bold text-sm text-[var(--foreground)]">
                Saurabh
              </span>
            </div>
            {/* <p className="text-[var(--muted-foreground)] text-sm leading-relaxed">
              Frontend Developer passionate about building beautiful, performant web experiences.
            </p> */}
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-[var(--foreground)] text-sm mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-[var(--muted-foreground)] hover:text-[var(--primary)] text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-[var(--foreground)] text-sm mb-4">Connect</h3>
            <div className="space-y-2">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--primary)] text-sm transition-colors"
              >
                <Mail size={14} />
                {personalInfo.email}
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--primary)] text-sm transition-colors"
              >
                <GithubIcon width={14} height={14} />
                GitHub Profile
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--primary)] text-sm transition-colors"
              >
                <LinkedinIcon width={14} height={14} />
                LinkedIn Profile
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* <p className="text-[var(--muted-foreground)] text-sm flex items-center gap-1">
            Built with{" "}
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <Heart size={14} className="text-red-400 mx-0.5" />
            </motion.span>{" "}
            using Next.js, TypeScript & Tailwind CSS
          </p> */}
          <p className="text-[var(--muted-foreground)] text-sm">
            © {new Date().getFullYear()} Saurabh Raj Kathayat. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
