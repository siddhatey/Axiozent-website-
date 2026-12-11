import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AmbientCyanBackdropProps {
  variant?: 'hero' | 'section' | 'dark';
}

export function AmbientCyanBackdrop({ variant = 'hero' }: AmbientCyanBackdropProps) {
  if (variant === 'dark') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-36 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[#00C8F0]/18 blur-[110px]" />
        <div className="absolute -bottom-40 right-[-10%] w-[520px] h-[380px] rounded-full bg-[#24517D]/45 blur-[100px]" />
      </div>
    );
  }

  if (variant === 'section') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-28 right-1/4 w-[520px] h-[340px] rounded-full bg-[#00C8F0]/10 dark:bg-[#00C8F0]/12 blur-[100px]" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[880px] h-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(0,200,240,0.16)_0%,_rgba(112,229,250,0.08)_45%,_transparent_75%)] dark:bg-[radial-gradient(ellipse_at_center,_rgba(0,200,240,0.22)_0%,_rgba(36,81,125,0.2)_50%,_transparent_78%)]" />
      <div className="absolute top-32 -left-24 w-[420px] h-[420px] rounded-full bg-[#EAF4FA]/75 dark:bg-[#24517D]/25 blur-[90px]" />
      <div className="absolute top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#00C8F0]/10 dark:bg-[#008FB8]/18 blur-[95px]" />
    </div>
  );
}
