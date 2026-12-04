export default function StatCard({ label, value, hint, icon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <p className="text-sm text-slate-500">{label}</p>
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-lg" aria-hidden="true">{icon}</span>
      </div>
      <p className="mt-2 text-3xl font-extrabold text-blue-950">{value}</p>
      {hint && <p className="mt-1 text-sm text-slate-500">{hint}</p>}
    </div>
  )
}
