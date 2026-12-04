import { useMemo } from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, Legend } from 'recharts'
import Card from '../components/Card'
import StatCard from '../components/StatCard'
import { courses } from '../data/mock'

const COLORS = ['#1d4ed8', '#3b82f6', '#93c5fd', '#bfdbfe']

export default function Analytics({ students, registrations }) {
  const data = useMemo(() => {
    const paid = registrations.filter(r => r.status === 'Paid')
    const pending = registrations.filter(r => r.status === 'Pending')
    const active = students.filter(s => s.status === 'Active')
    const courseData = courses.map(c => ({ name: c.title.length > 18 ? c.title.slice(0, 18) + '…' : c.title, registrations: registrations.filter(r => r.course === c.title && r.status !== 'Cancelled').length }))
    const categoryMap = {}
    courses.forEach(c => { categoryMap[c.category] = (categoryMap[c.category] || 0) + registrations.filter(r => r.course === c.title && r.status !== 'Cancelled').length })
    return { paid, pending, active, courseData, categoryData: Object.entries(categoryMap).map(([name, value]) => ({name, value})) }
  }, [students, registrations])
  const tick = { fontSize: 12, fill: '#64748b' }
  return (
    <div className="space-y-6">
      <header><h1 className="text-2xl font-extrabold text-blue-950">Analytics</h1><p className="text-slate-500">Understand academy performance through key metrics.</p></header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon="🎓" label="Active students" value={data.active.length} hint="Currently active learners" />
        <StatCard icon="📝" label="Total registrations" value={registrations.length} hint="All registration records" />
        <StatCard icon="✅" label="Paid registrations" value={data.paid.length} hint="Payment completed" />
        <StatCard icon="⏳" label="Pending registrations" value={data.pending.length} hint="Awaiting confirmation" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Registrations by course" subtitle="Non-cancelled registrations per course">
          <div className="h-80"><ResponsiveContainer width="100%" height="100%"><BarChart data={data.courseData} margin={{top:8,right:8,bottom:35,left:0}}><CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false}/><XAxis dataKey="name" tick={tick} angle={-20} textAnchor="end" interval={0}/><YAxis tick={tick} allowDecimals={false}/><Tooltip/><Bar dataKey="registrations" fill="#1d4ed8" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div>
        </Card>
        <Card title="Registrations by track" subtitle="Distribution across learning categories">
          <div className="h-80"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data.categoryData} dataKey="value" nameKey="name" innerRadius={65} outerRadius={105} paddingAngle={3}>{data.categoryData.map((entry,i)=><Cell key={entry.name} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip/><Legend/></PieChart></ResponsiveContainer></div>
        </Card>
      </div>
    </div>
  )
}
