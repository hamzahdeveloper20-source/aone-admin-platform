import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';

export default function ManagerHome() {
  const { t } = useLanguage();
  const { user } = useAuth();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-hero">
        <h2 className="text-2xl font-bold">{t('common.welcome')}, {user?.name}</h2>
        <p className="mt-2 text-[var(--text-secondary)]">
          Manager panel — sirf apni branch ka data (branchScope API se enforce hoga).
        </p>
      </div>
      <div className="card-surface p-6 text-sm text-[var(--text-secondary)]">
        Branch ID: <code className="text-primary-500">{user?.branchId ?? 'not assigned'}</code>
      </div>
    </div>
  );
}
