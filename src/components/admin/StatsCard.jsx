export default function StatsCard({ title, value, icon: Icon, hint }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">{title}</p>
          <p className="mt-2 text-2xl font-black text-neutral-900">{value}</p>
          {hint && <p className="mt-1 text-xs text-neutral-500">{hint}</p>}
        </div>
        {Icon && (
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
            <Icon className="h-5 w-5" />
          </span>
        )}
      </div>
    </div>
  );
}
