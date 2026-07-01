import { Users, Store, ShoppingBag, Wallet } from 'lucide-react';
import StatCard from '../../components/admin/StatCard';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';

export default function DashboardHome() {
  const { t } = useLanguage();
  const { user } = useAuth();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-hero">
        <div className="absolute -end-10 -top-10 h-40 w-40 rounded-full bg-primary-500/20 blur-3xl" />
        <h2 className="text-2xl font-bold">{t('common.welcome')}, {user?.name}</h2>
        <p className="mt-2 text-[var(--text-secondary)]">{t('app.tagline')}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t('admin.users')} value="—" icon={Users} trend="M5 API se connect hoga" />
        <StatCard label={t('admin.branches')} value="—" icon={Store} />
        <StatCard label={t('admin.bills')} value="—" icon={ShoppingBag} />
        <StatCard label={t('admin.cashflow')} value="—" icon={Wallet} />
      </div>

      <div className="card-surface p-6">
        <h3 className="font-semibold text-primary-500">Scaffold ready</h3>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Yeh dashboard shell purane POS jaisa layout use karti hai. Full data APIs PROMPT M5 se aayengi.
        </p>
      </div>
    </div>
  );
}
