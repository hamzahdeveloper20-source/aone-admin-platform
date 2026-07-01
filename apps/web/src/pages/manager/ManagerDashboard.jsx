import { useState } from 'react';
import { NavLink, Routes, Route, Navigate } from 'react-router-dom';
import {
  LayoutDashboard, ShoppingBag, UserCheck, Wallet, BarChart3, Menu, X, Sparkles, LogOut,
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle, { LanguageSwitcher } from '../../components/shared/ThemeToggle';
import PlaceholderPage from '../shared/PlaceholderPage';
import ManagerHome from './ManagerHome';

const NAV = [
  { path: '/manager', labelKey: 'manager.dashboard', icon: LayoutDashboard, end: true },
  { path: '/manager/bills', labelKey: 'manager.bills', icon: ShoppingBag },
  { path: '/manager/customers', labelKey: 'manager.customers', icon: UserCheck },
  { path: '/manager/cashflow', labelKey: 'manager.cashflow', icon: Wallet },
  { path: '/manager/reports', labelKey: 'manager.reports', icon: BarChart3 },
];

export default function ManagerDashboard() {
  const [open, setOpen] = useState(false);
  const { t, isRTL } = useLanguage();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]" dir={isRTL ? 'rtl' : 'ltr'}>
      {open && <div className="fixed inset-0 z-40 bg-black/60 md:hidden" onClick={() => setOpen(false)} />}
      <aside
        className={cn(
          'fixed top-0 start-0 z-50 h-full w-64 border-e border-[var(--border-glass)] bg-[var(--bg-glass-strong)] backdrop-blur-xl transition-transform md:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
        )}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-glass)] p-4">
          <div className="flex items-center gap-2">
            <div className="sidebar-brand-icon"><Sparkles className="h-4 w-4" /></div>
            <span className="font-bold text-sm">Manager</span>
          </div>
          <button type="button" className="md:hidden" onClick={() => setOpen(false)}><X /></button>
        </div>
        <nav className="p-3 space-y-1">
          {NAV.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150',
                  isActive ? 'nav-active' : 'text-stone-400 hover:bg-white/5',
                )
              }
            >
              <item.icon className="h-5 w-5" />
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="md:ms-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--border-glass)] glass-panel px-4">
          <button type="button" className="md:hidden btn-ghost !p-2" onClick={() => setOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>
          <p className="text-sm text-stone-400">Branch: {user?.branchId ?? '—'}</p>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
            <button type="button" onClick={logout} className="btn-ghost !p-2 text-status-error">
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </header>
        <main className="p-4 sm:p-6 max-w-[1400px] mx-auto">
          <Routes>
            <Route index element={<ManagerHome />} />
            <Route path="bills" element={<PlaceholderPage titleKey="manager.bills" />} />
            <Route path="customers" element={<PlaceholderPage titleKey="manager.customers" />} />
            <Route path="cashflow" element={<PlaceholderPage titleKey="manager.cashflow" />} />
            <Route path="reports" element={<PlaceholderPage titleKey="manager.reports" />} />
            <Route path="*" element={<Navigate to="/manager" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
