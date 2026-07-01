import { useLanguage } from '../../context/LanguageContext';
import { Link } from 'react-router-dom';

export default function UnauthorizedPage() {
  const { t } = useLanguage();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-4">
      <h1 className="text-2xl font-bold text-status-error">403</h1>
      <p>{t('common.unauthorized')}</p>
      <Link to="/login" className="btn-primary">Login</Link>
    </div>
  );
}
