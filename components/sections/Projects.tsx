"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ChevronRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/lib/data";
import type { Project } from "@/types";

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="bg-[var(--card)] border border-[var(--border)] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div
            className={`h-32 rounded-t-2xl bg-gradient-to-br ${project.imageGradient} relative flex items-end p-6`}
          >
            <div
              className="absolute inset-0 rounded-t-2xl opacity-20"
              style={{
                background:
                  "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.05) 20px, rgba(255,255,255,0.05) 40px)",
              }}
            />
            <div>
              <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">
                {project.category}
              </span>
              <h2 className="text-white font-black text-2xl">
                {project.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-6">
            <p className="text-[var(--muted-foreground)] leading-relaxed">
              {project.longDescription}
            </p>

            {/* Features */}
            <div>
              <h3 className="font-bold text-[var(--foreground)] mb-3">
                Key Features
              </h3>
              <ul className="space-y-2">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-[var(--muted-foreground)]"
                  >
                    <ChevronRight
                      size={14}
                      className="mt-0.5 text-[var(--primary)] shrink-0"
                    />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech stack */}
            <div>
              <h3 className="font-bold text-[var(--foreground)] mb-3">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--muted)] text-[var(--foreground)] border border-[var(--border)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="flex gap-3 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--primary)] text-white hover:opacity-90 transition-opacity"
                >
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors"
                >
                  <GithubIcon width={14} height={14} />
                  View Code
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

const categories = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    // <SectionWrapper id="projects">
    //   <SectionHeading
    //     label="Portfolio"
    //     title="My Projects"
    //     subtitle="A collection of production-ready applications and personal projects."
    //   />

    //   {/* Filter tabs */}
    //   <div className="flex flex-wrap gap-2 justify-center mb-10">
    //     {categories.map((cat) => (
    //       <button
    //         key={cat}
    //         onClick={() => setActiveFilter(cat)}
    //         className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
    //           activeFilter === cat
    //             ? "bg-[var(--primary)] text-white"
    //             : "bg-[var(--card)] border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
    //         }`}
    //       >
    //         {cat}
    //       </button>
    //     ))}
    //   </div>

    //   {/* Projects grid */}
    //   <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
    //     <AnimatePresence>
    //       {filtered.map((project, i) => (
    //         <motion.div
    //           key={project.id}
    //           layout
    //           initial={{ opacity: 0, scale: 0.9 }}
    //           animate={{ opacity: 1, scale: 1 }}
    //           exit={{ opacity: 0, scale: 0.9 }}
    //           transition={{ duration: 0.3, delay: i * 0.05 }}
    //           whileHover={{ y: -6, transition: { duration: 0.2 } }}
    //           className="rounded-2xl bg-[var(--card)] border border-[var(--border)] overflow-hidden cursor-pointer group"
    //           onClick={() => setSelected(project)}
    //         >
    //           {/* Card top gradient */}
    //           <div className={`h-2 bg-gradient-to-r ${project.imageGradient}`} />

    //           {/* Card image area */}
    //           <div className={`h-32 bg-gradient-to-br ${project.imageGradient} relative overflow-hidden flex items-center justify-center`}>
    //             <div className="absolute inset-0 opacity-10"
    //               style={{ background: "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.1) 20px, rgba(255,255,255,0.1) 40px)" }}
    //             />
    //             <span className="text-4xl font-black text-white/30 select-none group-hover:text-white/50 transition-colors">
    //               {project.shortTitle}
    //             </span>
    //             {project.liveUrl && (
    //               <span className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/20 text-white backdrop-blur-sm border border-white/30">
    //                 <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
    //                 LIVE
    //               </span>
    //             )}
    //           </div>

    //           {/* Card body */}
    //           <div className="p-5">
    //             <div className="flex items-start justify-between mb-2">
    //               <h3 className="font-bold text-[var(--foreground)] text-base group-hover:text-[var(--primary)] transition-colors">
    //                 {project.title}
    //               </h3>
    //               <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--muted)] text-[var(--muted-foreground)] shrink-0 ml-2">
    //                 {project.category}
    //               </span>
    //             </div>
    //             <p className="text-[var(--muted-foreground)] text-sm mb-4 line-clamp-2">
    //               {project.description}
    //             </p>
    //             <div className="flex flex-wrap gap-1.5">
    //               {project.tech.slice(0, 3).map((t) => (
    //                 <span
    //                   key={t}
    //                   className="px-2 py-1 rounded-md text-xs bg-[var(--muted)] text-[var(--foreground)] border border-[var(--border)]"
    //                 >
    //                   {t}
    //                 </span>
    //               ))}
    //               {project.tech.length > 3 && (
    //                 <span className="px-2 py-1 rounded-md text-xs bg-[var(--muted)] text-[var(--muted-foreground)] border border-[var(--border)]">
    //                   +{project.tech.length - 3}
    //                 </span>
    //               )}
    //             </div>
    //             <div className="flex items-center justify-between mt-3">
    //               <p className="text-xs text-[var(--primary)] font-medium group-hover:underline">
    //                 View details →
    //               </p>
    //               {project.liveUrl && (
    //                 <a
    //                   href={project.liveUrl}
    //                   target="_blank"
    //                   rel="noopener noreferrer"
    //                   onClick={(e) => e.stopPropagation()}
    //                   className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg
    //                     bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 transition-colors border border-emerald-500/20"
    //                 >
    //                   <ExternalLink size={10} />
    //                   Live
    //                 </a>
    //               )}
    //             </div>
    //           </div>
    //         </motion.div>
    //       ))}
    //     </AnimatePresence>
    //   </motion.div>

    //   {/* Modal */}
    //   {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    // </SectionWrapper>
    <></>
  );
}
