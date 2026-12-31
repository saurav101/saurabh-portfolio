"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Calendar, ExternalLink, X, Download, ZoomIn } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { certifications } from "@/lib/data";
import type { Certification } from "@/types";

function CertificateModal({
  cert,
  onClose,
}: {
  cert: Certification;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 30 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="bg-[var(--card)] border border-[var(--border)] rounded-2xl w-full max-w-4xl shadow-2xl flex flex-col overflow-hidden"
          style={{ height: "95vh" }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal header */}
          <div className={`shrink-0 flex items-center justify-between px-5 py-3.5 bg-gradient-to-r ${cert.color}`}>
            <div>
              <p className="text-white/70 text-[10px] font-semibold uppercase tracking-widest mb-0.5">
                Certificate
              </p>
              <h2 className="text-white font-bold text-base leading-tight">{cert.title}</h2>
              <p className="text-white/80 text-xs mt-0.5">{cert.issuer} &bull; {cert.date}</p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={cert.certificateUrl}
                download
                className="w-8 h-8 rounded-xl flex items-center justify-center bg-white/20 hover:bg-white/35 text-white transition-colors"
                title="Download PDF"
              >
                <Download size={15} />
              </a>
              <a
                href={cert.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-xl flex items-center justify-center bg-white/20 hover:bg-white/35 text-white transition-colors"
                title="Open in new tab"
              >
                <ZoomIn size={15} />
              </a>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-xl flex items-center justify-center bg-white/20 hover:bg-white/35 text-white transition-colors"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* PDF iframe — fills all remaining height */}
          <div className="flex-1 min-h-0 bg-[#525659]">
            <iframe
              src={`${cert.certificateUrl}#view=FitH&toolbar=1&navpanes=0&scrollbar=0`}
              className="w-full h-full border-0"
              title={cert.title}
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Certifications() {
  const [viewingCert, setViewingCert] = useState<Certification | null>(null);

  return (
    <SectionWrapper id="certifications" className="bg-[var(--muted)] bg-opacity-30">
      <SectionHeading
        label="Certifications"
        title="My Credentials"
        subtitle="Professional certifications that validate my technical expertise."
      />

      <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] relative overflow-hidden group"
          >
            {/* Gradient accent */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.color}`} />
            <div
              className={`absolute -right-8 -top-8 w-24 h-24 rounded-full opacity-5 bg-gradient-to-br ${cert.color}`}
            />

            <div
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}
            >
              <Award size={22} />
            </div>

            <h3 className="font-bold text-[var(--foreground)] text-lg mb-1">{cert.title}</h3>
            <p
              className={`text-sm font-semibold mb-3 bg-gradient-to-r ${cert.color} bg-clip-text`}
              style={{ WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
            >
              {cert.issuer}
            </p>

            <div className="flex items-center gap-1.5 text-xs text-[var(--muted-foreground)] mb-3">
              <Calendar size={12} />
              <span>{cert.date}</span>
            </div>

            <p className="text-[var(--muted-foreground)] text-sm leading-relaxed mb-4">
              {cert.description}
            </p>

            {cert.certificateUrl ? (
              <button
                onClick={() => setViewingCert(cert)}
                className={`flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-xl
                  bg-gradient-to-r ${cert.color} text-white opacity-90 hover:opacity-100
                  transition-opacity`}
              >
                <ExternalLink size={12} />
                View Certificate
              </button>
            ) : (
              <div className="flex items-center gap-2 text-xs text-[var(--muted-foreground)] font-medium cursor-default">
                <ExternalLink size={12} />
                <span>Certificate Available</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Additional info */}
      {/* <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-10 text-center p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] max-w-2xl mx-auto"
      >
        <p className="text-[var(--muted-foreground)] text-sm">
          Continuously learning and expanding my skill set through online courses, workshops,
          and hands-on project experience. Always staying up-to-date with the latest web technologies.
        </p>
      </motion.div> */}

      {/* PDF Modal */}
      {viewingCert && (
        <CertificateModal cert={viewingCert} onClose={() => setViewingCert(null)} />
      )}
    </SectionWrapper>
  );
}
