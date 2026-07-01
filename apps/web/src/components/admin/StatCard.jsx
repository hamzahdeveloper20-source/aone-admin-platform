export default function StatCard({ label, value, icon: Icon, trend }) {
  return (
    <div className="stat-tile">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[var(--text-secondary)]">{label}</p>
          <p className="mt-1 text-2xl font-bold text-[var(--text-primary)]">{value}</p>
          {trend && <p className="mt-1 text-xs text-accent-500">{trend}</p>}
        </div>
        {Icon && (
          <div className="rounded-xl bg-primary-500/10 p-2.5 text-primary-500">
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </div>
  );
}
