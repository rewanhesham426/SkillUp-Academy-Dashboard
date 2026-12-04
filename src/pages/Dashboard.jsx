import { useMemo } from 'react'
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts'
import StatCard from '../components/StatCard'
import Card from '../components/Card'
import { courses } from '../data/mock'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const BLUES = ['#1d4ed8', '#3b82f6', '#93c5fd']

export default function Dashboard({ students, registrations }) {
  const stats = useMemo(() => {
    const active = registrations.filter((r) => r.status !== 'Cancelled')
    const price = Object.fromEntries(courses.map((c) => [c.title, c.price]))
    const revenue = registrations.filter((r) => r.status === 'Paid').reduce((s, r) => s + price[r.course], 0)
    const avgCompletion = Math.round(courses.reduce((s, c) => s + c.completion, 0) / courses.length)

    const byMonth = {}
    active.forEach((r) => { const m = Number(r.date.slice(5, 7)) - 1; byMonth[m] = (byMonth[m] || 0) + 1 })
    const monthly = Object.keys(byMonth).map(Number).sort((a, b) => a - b).map((m) => ({ month: MONTHS[m], registrations: byMonth[m] }))

    const perCourse = courses.map((c) => ({ name: c.title, registrations: active.filter((r) => r.course === c.title).length }))

    const cats = {}
    perCourse.forEach((p, i) => { const cat = courses[i].category; cats[cat] = (cats[cat] || 0) + p.registrations })
    const byCategory = Object.entries(cats).map(([name, value]) => ({ name, value }))

    return {
      revenue, avgCompletion, monthly, perCourse, byCategory,
      pending: registrations.filter((r) => r.status === 'Pending').length,
      activeStudents: students.filter((s) => s.status === 'Active').length,
      total: active.length,
    }
  }, [students, registrations])

  const tick = { fontSize: 12, fill: '#64748b' }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold text-blue-950">Dashboard</h1>
        <p className="text-slate-500">A quick overview of SkillUp Academy.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon="🎓" label="Active students" value={stats.activeStudents} hint={`${students.length} students in total`} />
        <StatCard icon="📝" label="Registrations" value={stats.total} hint={`${stats.pending} pending`} />
        <StatCard icon="💰" label="Revenue (paid)" value={`${stats.revenue.toLocaleString()} EGP`} />
        <StatCard icon="✅" label="Avg. completion rate" value={`${stats.avgCompletion}%`} hint="Across all courses" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card title="Registrations over time" subtitle="New registrations per month (cancelled excluded)">
            <div className="h-72">
              <ResponsiveContainer>
                <AreaChart data={stats.monthly}>
                  <defs>
                    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="month" tick={tick} tickLine={false} axisLine={false} />
                  <YAxis tick={tick} tickLine={false} axisLine={false} allowDecimals={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="registrations" stroke="#1d4ed8" strokeWidth={2.5} fill="url(#g)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <Card title="Registrations by track" subtitle="Share of each learning track">
          <div className="h-72">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={stats.byCategory} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                  {stats.byCategory.map((_, i) => <Cell key={i} fill={BLUES[i % BLUES.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Registrations by course" subtitle="Which courses attract the most students">
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={stats.perCourse} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis type="number" tick={tick} tickLine={false} axisLine={false} allowDecimals={false} />
                <YAxis type="category" dataKey="name" tick={tick} tickLine={false} axisLine={false} width={130} />
                <Tooltip />
                <Bar dataKey="registrations" fill="#1d4ed8" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Course performance" subtitle="Average score and completion rate (%)">
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={courses.map((c) => ({ name: c.title.split(' ')[0], 'Avg. score': c.avgScore, Completion: c.completion }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tick={tick} tickLine={false} axisLine={false} />
                <YAxis tick={tick} tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="Avg. score" fill="#1d4ed8" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Completion" fill="#93c5fd" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  )
}
