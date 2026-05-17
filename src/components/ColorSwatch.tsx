import { motion } from "motion/react";

interface ColorSwatchProps {
  color: {
    hex: string;
    name: string;
    reason?: string;
  };
  delay?: number;
}

export function ColorSwatch({ color, delay = 0 }: ColorSwatchProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      className="group relative flex flex-col items-center gap-1.5"
    >
      <div
        className="w-12 h-12 rounded-[6px] border border-black/5 shadow-sm transition-transform group-hover:scale-105"
        style={{ backgroundColor: color.hex }}
      />
      <span className="text-center text-[10px] font-medium text-text-muted uppercase tracking-tight">
        {color.name}
      </span>
      {color.reason && (
        <div className="absolute -top-12 z-10 hidden w-32 rounded bg-black/80 p-2 text-[10px] text-white group-hover:block transition-all backdrop-blur-sm">
          {color.reason}
        </div>
      )}
    </motion.div>
  );
}
