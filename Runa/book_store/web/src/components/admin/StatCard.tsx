type StatCardProps = {
  label: string;
  value: string;
  hint?: string;
  className?: string;
};

export function StatCard({
  label,
  value,
  hint,
  className = '',
}: StatCardProps) {
  return (
    <div className={`rounded-xl border bg-border p-4 shadow-sm ${className}`}>
      <p className="text-sm text-lighter">{label}</p>

      <p className="mt-2 text-2xl font-bold">{value}</p>

      {hint ? <p className="mt-1 text-sm text-lighter">{hint}</p> : null}
    </div>
  );
}
