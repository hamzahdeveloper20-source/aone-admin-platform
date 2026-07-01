import { motion } from 'framer-motion';
import { Building2, Sparkles, Shield, Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import ThemeToggle, { LanguageSwitcher } from '../shared/ThemeToggle';
import AnimatedBackground from './AnimatedBackground';
import { cn } from '../../utils/cn';

export default function AuthShell({ children, badge, title, subtitle }) {
  const { t, isRTL, lang } = useLanguage();

  return (
    <div className="relative flex min-h-screen flex-col" dir={isRTL ? 'rtl' : 'ltr'}>
      <AnimatedBackground />

      {/* Header */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="hub-header relative z-20"
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 3 }}
              className="hub-logo-3d flex h-11 w-11 items-center justify-center rounded-2xl"
            >
              <Sparkles className="h-5 w-5 text-white" />
            </motion.div>
            <div>
              <p className={cn('text-sm font-bold tracking-tight text-[var(--text-primary)]', lang === 'ur' && 'font-urdu text-base')}>
                {t('app.hubName')}
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                Business Hub
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </motion.header>

      {/* Main */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-8 sm:px-6">
        <div className="w-full max-w-2xl">
          {(title || badge) && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mb-6 text-center sm:mb-8"
            >
              {badge && (
                <span className="hub-badge mb-3 inline-flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5" />
                  {badge}
                </span>
              )}
              {title && (
                <h1 className={cn('text-2xl font-bold sm:text-3xl text-[var(--text-primary)]', lang === 'ur' && 'font-urdu')}>
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className={cn('mt-2 text-sm text-[var(--text-secondary)] sm:text-base', lang === 'ur' && 'font-urdu')}>
                  {subtitle}
                </p>
              )}
            </motion.div>
          )}
          {children}
        </div>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="hub-footer relative z-20"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-4 text-center sm:flex-row sm:px-6 sm:text-start">
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Shield className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span>{t('app.secureNote')}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Globe className="h-3.5 w-3.5" />
            <span>© {new Date().getFullYear()} {t('app.hubName')}</span>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
