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
    <div
      className={`rounded-2xl border border-white/10 bg-[#1c2434] p-5 ${className}`}
    >
      <p className="text-sm text-white/60">{label}</p>

      <p className="mt-2 text-2xl font-semibold text-white">{value}</p>

      {hint ? <p className="mt-1 text-sm text-white/45">{hint}</p> : null}
    </div>
  );
}
