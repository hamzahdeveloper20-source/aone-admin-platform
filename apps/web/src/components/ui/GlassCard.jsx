import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export default function GlassCard({ children, className, delay = 0.2 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={cn('hub-glass-card perspective-1000', className)}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="hub-glass-shine pointer-events-none absolute inset-0 rounded-[inherit]" />
      {children}
    </motion.div>
  );
}
