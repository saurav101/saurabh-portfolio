"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowDown, Download, Eye, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { personalInfo } from "@/lib/data";

function TypewriterText({ texts }: { texts: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = texts[currentIndex];
    const speed = isDeleting ? 50 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayed.length < current.length) {
          setDisplayed(current.slice(0, displayed.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayed.length > 0) {
          setDisplayed(displayed.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((i) => (i + 1) % texts.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, currentIndex, texts]);

  return (
    <span className="gradient-text font-bold">
      {displayed}
      <span className="animate-pulse text-[var(--primary)]">|</span>
    </span>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="text-center lg:text-left"
          >
            {/* Status badge */}
            <motion.div
              variants={item}
              className="flex justify-center lg:justify-start mb-6"
            >
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold
                bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {personalInfo.availability}
              </span>
            </motion.div>

            {/* Greeting */}
            <motion.p
              variants={item}
              className="text-[var(--muted-foreground)] text-lg mb-2 font-medium"
            >
              Hello, I&apos;m
            </motion.p>

            {/* Name */}
            <motion.h1
              variants={item}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-[var(--foreground)] mb-4 leading-tight"
            >
              Saurabh Raj
              <br />
              <span className="gradient-text">Kathayat</span>
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              variants={item}
              className="text-xl sm:text-2xl mb-6 h-8"
            >
              <TypewriterText texts={personalInfo.roles} />
            </motion.div>

            {/* Summary */}
            <motion.p
              variants={item}
              className="text-[var(--muted-foreground)] text-base leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
            >
              {/* Building scalable web applications with React, Next.js &
              TypeScript. Passionate about clean code, great UX, and real-world
              impact. */}
              CSIT graduate with hands-on experience in application
              troubleshooting, technical problem-solving, functional testing,
              and user access management. Possess foundational knowledge of
              computer hardware, Windows installation and troubleshooting,
              networking concepts, and computer systems. Cisco IT Essentials
              certified, with strong analytical and communication skills.
              Interested in IT support, computer maintenance, and providing
              technical assistance to users. Eager to learn and contribute to
              daily IT operations.
            </motion.p>

            {/* Location */}
            <motion.div
              variants={item}
              className="flex items-center justify-center lg:justify-start gap-2 text-sm text-[var(--muted-foreground)] mb-8"
            >
              <MapPin size={14} className="text-[var(--primary)]" />
              <span>{personalInfo.location}</span>
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              variants={item}
              className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
            >
              {/* <button
                onClick={() => scrollToSection("projects")}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm
                  bg-[var(--primary)] text-white hover:opacity-90 transition-opacity glow"
              >
                <Eye size={16} />
                View Experience
              </button> */}
              <a
                href="/SAURABH RAJ KATHAYAT_CV.pdf"
                download="SAURABH RAJ KATHAYAT_CV.pdf"
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm
                  border border-[var(--border)] text-[var(--foreground)]
                  hover:bg-[var(--muted)] transition-colors"
              >
                <Download size={16} />
                Download Resume
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={item}
              className="flex gap-3 justify-center lg:justify-start"
            >
              {[
                {
                  href: personalInfo.github,
                  icon: <GithubIcon width={18} height={18} />,
                  label: "GitHub",
                },
                {
                  href: personalInfo.linkedin,
                  icon: <LinkedinIcon width={18} height={18} />,
                  label: "LinkedIn",
                },
                {
                  href: `mailto:${personalInfo.email}`,
                  icon: <Mail size={18} />,
                  label: "Email",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl flex items-center justify-center
                    bg-[var(--muted)] text-[var(--muted-foreground)]
                    hover:bg-[var(--primary)] hover:text-white transition-all duration-200 hover:scale-105"
                >
                  {social.icon}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right side — avatar / decorative card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Outer glow ring */}
              <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full animated-border p-1">
                <div className="w-full h-full rounded-full bg-[var(--card)] flex items-center justify-center overflow-hidden relative">
                  {/* Avatar placeholder with initials */}
                  <div
                    className="w-full h-full flex items-center justify-center text-7xl font-black gradient-text select-none"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--muted) 0%, var(--card) 100%)",
                    }}
                  >
                    SRK
                  </div>
                </div>
              </div>

              {/* Floating skill badges */}
              {/* <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -right-4 px-3 py-1.5 rounded-xl glass text-xs font-semibold text-[var(--foreground)] shadow-lg"
              >
                ⚛️ React.js
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3.5,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute -bottom-4 -left-4 px-3 py-1.5 rounded-xl glass text-xs font-semibold text-[var(--foreground)] shadow-lg"
              >
                ▲ Next.js
              </motion.div>
              <motion.div
                animate={{ x: [0, -8, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute top-1/2 -translate-y-1/2 -left-16 px-3 py-1.5 rounded-xl glass text-xs font-semibold text-[var(--foreground)] shadow-lg"
              >
                🔷 TypeScript
              </motion.div> */}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex justify-center mt-16"
        >
          <button
            onClick={() => scrollToSection("about")}
            className="flex flex-col items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors group"
          >
            <span className="text-xs tracking-widest uppercase">
              Scroll Down
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <ArrowDown
                size={18}
                className="group-hover:text-[var(--primary)]"
              />
            </motion.div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
