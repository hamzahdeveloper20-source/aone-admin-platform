import { useLanguage } from '../../context/LanguageContext';

export default function PlaceholderPage({ titleKey }) {
  const { t } = useLanguage();
  return (
    <div className="card-surface p-8 text-center animate-fade-in">
      <h2 className="text-xl font-semibold">{t(titleKey)}</h2>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        Module scaffold — PROMPT M5/M6 se implement hoga.
      </p>
    </div>
  );
}
