import { motion } from "motion/react";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function WaveDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-2 text-gold">
      <span className="h-px w-12 bg-gold/40" />
      <svg width="34" height="12" viewBox="0 0 34 12" fill="none">
        <path
          d="M1 6c4-6 8 6 12 0s8 6 12 0 8 6 8 0"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="h-px w-12 bg-gold/40" />
    </div>
  );
}
