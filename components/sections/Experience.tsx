"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar, ChevronRight } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <SectionHeading
        label="Work Experience"
        title="My Journey"
        // subtitle="Real-world experience building production applications that matter."
      />

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 md:left-1/2 md:-translate-x-0.5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--primary)] via-[var(--accent)] to-transparent" />

        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`relative flex gap-6 md:gap-0 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-[18px] md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full border-2 border-[var(--primary)] bg-[var(--background)] z-10 flex items-center justify-center">
                <div
                  className={`w-2 h-2 rounded-full ${
                    exp.current
                      ? "bg-emerald-400 animate-pulse"
                      : "bg-[var(--primary)]"
                  }`}
                />
              </div>

              {/* Content — desktop alternating, mobile always right */}
              <div
                className={`ml-14 md:ml-0 w-full md:w-5/12 ${i % 2 === 0 ? "md:pr-12" : "md:pl-12 md:ml-auto"}`}
              >
                <motion.div
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-4"
                >
                  {/* Header */}
                  <div>
                    <div className="flex items-start justify-between gap-2 flex-wrap mb-1">
                      <h3 className="font-bold text-[var(--foreground)] text-lg">
                        {exp.role}
                      </h3>
                      {/* {exp.current && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          Current
                        </span>
                      )} */}
                    </div>
                    <div className="flex items-center gap-2 text-[var(--primary)] font-semibold text-sm">
                      <Briefcase size={14} />
                      <span>{exp.company}</span>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-[var(--muted-foreground)]">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={12} />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <ul className="space-y-1.5">
                    {exp.description.map((d, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm text-[var(--muted-foreground)]"
                      >
                        <ChevronRight
                          size={14}
                          className="mt-0.5 text-[var(--primary)] shrink-0"
                        />
                        {d}
                      </li>
                    ))}
                  </ul>

                  {/* Projects */}
                  {/* <div>
                    <p className="text-xs font-semibold text-[var(--muted-foreground)] mb-2 uppercase tracking-wider">
                      Projects
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.projects.map((p) => (
                        <span
                          key={p}
                          className="px-2 py-1 rounded-lg text-xs bg-[var(--primary)] bg-opacity-10 text-[var(--primary)] border border-[var(--primary)] border-opacity-20"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div> */}

                  {/* Tech stack */}
                  {/* <div className="flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--muted)] text-[var(--foreground)] border border-[var(--border)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div> */}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
