"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillCategories } from "@/lib/data";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].name);

  const activeSkills =
    skillCategories.find((c) => c.name === activeCategory)?.skills ?? [];

  return (
    <SectionWrapper id="skills" className="bg-[var(--muted)] bg-opacity-30">
      <SectionHeading
        label="Technical Skills"
        title="My Tech Stack"
        // subtitle="Technologies and tools I use to build modern web applications."
      />

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {skillCategories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setActiveCategory(cat.name)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
              activeCategory === cat.name
                ? "bg-[var(--primary)] text-white shadow-lg shadow-indigo-500/20"
                : "bg-[var(--card)] border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:border-[var(--primary)]"
            }`}
          >
            <span>{cat.icon}</span>
            {cat.name}
          </button>
        ))}
      </div>

      {/* Skills grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {activeSkills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] group"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{skill.icon}</span>
                <span className="font-semibold text-[var(--foreground)] text-sm">
                  {skill.name}
                </span>
              </div>

              {/* Progress bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-[var(--muted-foreground)]">
                    Proficiency
                  </span>
                  <span className="text-[var(--primary)] font-semibold">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--muted)] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1,
                      delay: 0.2 + i * 0.05,
                      ease: "easeOut",
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* All skills quick view */}
      {/* <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-10 p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)]"
      >
        <p className="text-sm font-semibold text-[var(--muted-foreground)] mb-4 text-center">
          All Technologies
        </p>
        <div className="flex flex-wrap gap-2 justify-center">
          {skillCategories.flatMap((c) => c.skills).map((skill) => (
            <span
              key={skill.name}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--muted)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors cursor-default"
            >
              {skill.icon} {skill.name}
            </span>
          ))}
        </div>
      </motion.div> */}
    </SectionWrapper>
  );
}
