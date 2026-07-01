import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function SetupStepIndicator({ steps, currentStep }) {
  return (
    <div className="mb-8">
      <div className="relative flex items-center justify-between">
        <div className="absolute start-0 end-0 top-5 mx-8 h-0.5 bg-[var(--border-color)]">
          <motion.div
            className="h-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
            initial={{ width: '0%' }}
            animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />
        </div>

        {steps.map((step, i) => {
          const num = i + 1;
          const done = num < currentStep;
          const active = num === currentStep;

          return (
            <div key={step.key} className="relative z-10 flex flex-col items-center gap-2">
              <motion.div
                animate={active ? { scale: [1, 1.08, 1] } : {}}
                transition={{ duration: 0.4 }}
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-2xl border-2 text-sm font-bold transition-all duration-300',
                  done && 'border-[var(--accent-secondary)] bg-[var(--accent-secondary)] text-white shadow-lg shadow-emerald-500/30',
                  active && 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-lg shadow-violet-500/40 hub-step-pulse',
                  !done && !active && 'border-[var(--border-color)] bg-[var(--bg-glass)] text-[var(--text-muted)]',
                )}
              >
                {done ? <Check className="h-5 w-5" /> : num}
              </motion.div>
              <span
                className={cn(
                  'hidden max-w-[72px] text-center text-[10px] font-medium sm:block',
                  active ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)]',
                )}
              >
                {step.short}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
