import { Menu, LogOut } from 'lucide-react';
import ThemeToggle, { LanguageSwitcher } from '../shared/ThemeToggle';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../utils/cn';

export default function AdminHeader({ title, onMenuClick }) {
  const { user, logout } = useAuth();
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-color)] glass-panel">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button type="button" className="btn-ghost !p-2.5 lg:hidden" onClick={onMenuClick}>
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-semibold text-[var(--text-primary)]">{title}</h1>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <div className="hidden sm:block text-end">
            <p className="text-sm font-medium">{user?.name}</p>
            <p className="text-xs text-[var(--text-secondary)]">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={logout}
            className={cn('btn-ghost !p-2.5 text-status-error')}
            title={t('auth.logout')}
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
