import { Sun, Moon, Languages } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../utils/cn';

export default function ThemeToggle({ className }) {
  const { isDark, toggleTheme } = useTheme();
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.92 }}
      onClick={toggleTheme}
      className={cn('btn-ghost !p-2.5 !rounded-xl', className)}
      aria-label="Toggle theme"
    >
      <motion.div
        key={isDark ? 'dark' : 'light'}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {isDark ? (
          <Sun className="h-5 w-5 text-amber-400" />
        ) : (
          <Moon className="h-5 w-5 text-indigo-500" />
        )}
      </motion.div>
    </motion.button>
  );
}

export function LanguageSwitcher({ className }) {
  const { lang, setLanguage } = useLanguage();
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.05 }}
      onClick={() => setLanguage(lang === 'en' ? 'ur' : 'en')}
      className={cn(
        'btn-ghost !px-3 !py-2.5 text-xs font-bold !rounded-xl',
        lang === 'ur' && 'font-urdu',
        className,
      )}
    >
      <Languages className="h-4 w-4 text-[var(--accent-secondary)]" />
      {lang === 'en' ? 'اردو' : 'EN'}
    </motion.button>
  );
}
