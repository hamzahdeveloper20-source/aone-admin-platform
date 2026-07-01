import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Users, Store, UserCheck, ShoppingBag,
  Wallet, BarChart3, HardDrive, X, Sparkles,
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';

const NAV_GROUPS = [
  {
    labelKey: 'admin.groups.overview',
    items: [
      { path: '/admin', labelKey: 'admin.dashboard', icon: LayoutDashboard, end: true },
    ],
  },
  {
    labelKey: 'admin.groups.management',
    items: [
      { path: '/admin/users', labelKey: 'admin.users', icon: Users },
      { path: '/admin/branches', labelKey: 'admin.branches', icon: Store },
      { path: '/admin/customers', labelKey: 'admin.customers', icon: UserCheck },
      { path: '/admin/bills', labelKey: 'admin.bills', icon: ShoppingBag },
    ],
  },
  {
    labelKey: 'admin.groups.finance',
    items: [
      { path: '/admin/cashflow', labelKey: 'admin.cashflow', icon: Wallet },
    ],
  },
  {
    labelKey: 'admin.groups.reportsLogs',
    items: [
      { path: '/admin/reports', labelKey: 'admin.reports', icon: BarChart3 },
    ],
  },
  {
    labelKey: 'admin.groups.data',
    items: [
      { path: '/admin/backup', labelKey: 'admin.backup', icon: HardDrive },
    ],
  },
];

export default function AdminSidebar({ open, onClose }) {
  const { t } = useLanguage();
  const { isDark } = useTheme();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          'fixed top-0 start-0 z-50 flex h-full w-72 flex-col border-e glass-panel transition-transform duration-300 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          isDark ? 'border-[var(--border-glass)]' : 'border-indigo-200/40',
        )}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-color)] p-4">
          <div className="flex items-center gap-3">
            <div className="sidebar-brand-icon">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold text-[var(--text-primary)]">{t('app.name')}</p>
              <p className="text-xs text-[var(--text-secondary)]">Super Admin</p>
            </div>
          </div>
          <button type="button" className="lg:hidden btn-ghost !p-2" onClick={onClose}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-6">
          {NAV_GROUPS.map((group) => (
            <div key={group.labelKey}>
              <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                {t(group.labelKey)}
              </p>
              <ul className="space-y-1">
                {group.items.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.end}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150',
                          isActive
                            ? 'nav-active'
                            : 'text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text-primary)]',
                        )
                      }
                    >
                      <item.icon className="h-5 w-5 shrink-0" />
                      {t(item.labelKey)}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
