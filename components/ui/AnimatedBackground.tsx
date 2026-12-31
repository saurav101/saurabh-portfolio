"use client";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-[var(--background)] transition-colors duration-300" />

      {/* Animated blobs */}
      <div
        className="blob absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-20 dark:opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, #6366f1, #8b5cf6)" }}
      />
      <div
        className="blob blob-delay-2 absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full opacity-15 dark:opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #06b6d4, #3b82f6)" }}
      />
      <div
        className="blob blob-delay-4 absolute -bottom-40 left-1/3 w-[500px] h-[500px] rounded-full opacity-15 dark:opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #ec4899, #8b5cf6)" }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}
