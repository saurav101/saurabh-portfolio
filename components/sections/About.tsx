"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Code2, Target } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { personalInfo, education } from "@/lib/data";

const highlights = [
  {
    icon: <Code2 size={22} />,
    title: "MERN Stack Expert",
    description:
      "Proficient in MongoDB, Express.js, React.js, and Node.js for full-stack development.",
    color: "from-indigo-500 to-violet-500",
  },
  {
    icon: <Briefcase size={22} />,
    title: "Real-World Experience",
    description:
      "Production-ready apps at Autonomous Technology & Xittoo Tech serving real users.",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: <Target size={22} />,
    title: "Detail-Oriented",
    description:
      "Focus on clean code, performance optimization, and exceptional UI/UX design.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: <GraduationCap size={22} />,
    title: "BSc. CSIT Graduate",
    description:
      "Strong academic foundation in Computer Science with 72.02% from Samriddhi College.",
    color: "from-orange-500 to-amber-500",
  },
];

export default function About() {
  return (
    <SectionWrapper id="about">
      {/* <SectionHeading
        label="About Me"
        title="Who I Am"
        // subtitle="Passionate frontend developer turning ideas into beautiful, functional web experiences."
      /> */}

      {/* <div className="grid lg:grid-cols-2 gap-12 items-start"> */}
      <div className="w-full flex justify-center items-center">
        {/* Left — bio */}
        <motion.div
          // initial={{ opacity: 0, x: -40 }}
          // whileInView={{ opacity: 1, x: 0 }}
          // viewport={{ once: true }}
          // transition={{ duration: 0.7 }}
          // className="space-y-6"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-2xl mx-auto"
        >
          <div className="p-8 md:p-10 rounded-3xl bg-[var(--card)] border border-[var(--border)] shadow-lg">
            <h3 className="font-bold text-[var(--foreground)] mb-7 flex items-center gap-3 text-xl md:text-2xl">
              <GraduationCap size={34} className="text-[var(--primary)]" />
              Education
            </h3>

            <div className="space-y-7">
              {education.map((edu, i) => (
                <div key={i} className="flex gap-5">
                  <div className="w-3 h-3 mt-2 rounded-full bg-[var(--primary)] shrink-0" />

                  <div className="space-y-1.5">
                    <p className="font-semibold text-[var(--foreground)] text-base md:text-lg">
                      {edu.degree}
                    </p>

                    <p className="text-[var(--primary)] text-base">
                      {edu.institution}
                    </p>

                    <p className="text-[var(--muted-foreground)] text-sm md:text-base">
                      {edu.period} &bull; {edu.grade}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] space-y-4">
            <p className="text-[var(--foreground)] leading-relaxed">
              {personalInfo.summary}
            </p>
            <p className="text-[var(--muted-foreground)] leading-relaxed">
              I thrive on solving complex frontend challenges and turning designs into pixel-perfect,
              highly performant applications. Whether it&apos;s building a pharmacy management system or
              an e-commerce platform, I bring the same dedication and technical depth to every project.
            </p>
          </div> */}

          {/* Education */}
          {/* <div className="p-6 rounded-3xl bg-[var(--card)] border border-[var(--border)]">
            <h3 className="font-bold text-[var(--foreground)] mb-4 flex items-center gap-2">
              <GraduationCap size={30} className="text-[var(--primary)]" />
              Education
            </h3>
            <div className="space-y-5">
              {education.map((edu, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-2 h-2 mt-2 rounded-full bg-[var(--primary)] shrink-0" />
                  <div>
                    <p className="font-semibold text-[var(--foreground)] text-sm">
                      {edu.degree}
                    </p>
                    <p className="text-[var(--primary)] text-sm">
                      {edu.institution}
                    </p>
                    <p className="text-[var(--muted-foreground)] text-xs">
                      {edu.period} &bull; {edu.grade}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div> */}

          {/* Stats */}
          {/* <div className="grid grid-cols-3 gap-3">
            {[
              { value: "2+", label: "Years Experience" },
              { value: "8+", label: "Projects Built" },
              { value: "2", label: "Companies" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)] text-center"
              >
                <p className="text-2xl font-black gradient-text">{stat.value}</p>
                <p className="text-[var(--muted-foreground)] text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </div> */}
        </motion.div>

        {/* Right — highlights */}
        {/* <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid sm:grid-cols-2 gap-4"
        >
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] group cursor-default"
            >
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${h.color} flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform`}
              >
                {h.icon}
              </div>
              <h3 className="font-bold text-[var(--foreground)] text-sm mb-1">
                {h.title}
              </h3>
              <p className="text-[var(--muted-foreground)] text-xs leading-relaxed">
                {h.description}
              </p>
            </motion.div>
          ))}
        </motion.div> */}
      </div>
    </SectionWrapper>
  );
}
