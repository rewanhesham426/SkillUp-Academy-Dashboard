const styles = {
  Paid: 'bg-blue-100 text-blue-800',
  Active: 'bg-blue-100 text-blue-800',
  Pending: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200',
  Inactive: 'bg-slate-100 text-slate-600',
  Cancelled: 'bg-slate-100 text-slate-600',
}
export default function Badge({ children }) {
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[children] || ''}`}>{children}</span>
}
