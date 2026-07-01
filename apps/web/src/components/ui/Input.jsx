import { cn } from '../../utils/cn';

export default function Input({ label, error, hint, icon: Icon, className, ...props }) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="input-label flex items-center gap-1.5">
          {Icon && <Icon className="h-3.5 w-3.5 text-[var(--accent-primary)]" />}
          {label}
        </label>
      )}
      <input
        className={cn('input-field', error && 'border-status-error focus:ring-red-500/20', className)}
        {...props}
      />
      {hint && !error && (
        <p className="text-[10px] text-[var(--text-muted)]">{hint}</p>
      )}
      {error && <p className="text-xs text-status-error">{error}</p>}
    </div>
  );
}
