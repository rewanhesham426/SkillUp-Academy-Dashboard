const items = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'students', label: 'Students', icon: '🎓' },
  { id: 'registrations', label: 'Registrations', icon: '📝' },
  { id: 'courses', label: 'Courses', icon: '📚' },
  { id: 'analytics', label: 'Analytics', icon: '📈' },
]

export default function Sidebar({ page, setPage }) {
  return (
    <aside className="border-b border-slate-200 bg-white md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0 md:border-r md:border-b-0">
      <div className="flex items-center gap-2.5 px-5 py-4 text-lg font-extrabold md:py-6">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-700 text-white">S</span>
        SkillUp Admin
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:pb-0">
        {items.map((it) => (
          <button
            key={it.id}
            onClick={() => setPage(it.id)}
            className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-left text-[15px] font-medium whitespace-nowrap transition ${
              page === it.id ? 'bg-blue-700 text-white' : 'text-slate-600 hover:bg-blue-50'
            }`}
          >
            <span aria-hidden="true">{it.icon}</span>
            {it.label}
          </button>
        ))}
      </nav>
    </aside>
  )
}
