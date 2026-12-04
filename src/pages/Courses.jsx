import { courses } from '../data/mock'
import Card from '../components/Card'
import StatCard from '../components/StatCard'

export default function Courses() {
  const total = courses.length
  const tracks = [...new Set(courses.map((c) => c.category))].length
  return (
    <div className="space-y-6">
      <header><h1 className="text-2xl font-extrabold text-blue-950">Courses</h1><p className="text-slate-500">Explore and review all SkillUp Academy courses.</p></header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon="📚" label="Total courses" value={total} hint="Available learning programs" />
        <StatCard icon="🧭" label="Learning tracks" value={tracks} hint="Across academy subjects" />
        <StatCard icon="👩‍🎓" label="Enrolled learners" value="36" hint="Based on sample registrations" />
        <StatCard icon="⭐" label="Average completion" value={`${Math.round(courses.reduce((a,c)=>a+c.completion,0)/total)}%`} hint="Across all courses" />
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {courses.map((course, i) => (
          <Card key={course.title} title={course.title} subtitle={course.category}>
            <div className="flex items-center justify-between"><span className="text-sm text-slate-500">Course price</span><strong className="text-blue-800">{course.price.toLocaleString()} EGP</strong></div>
            <div className="mt-4 flex items-center justify-between text-sm"><span className="text-slate-500">Average score</span><strong>{course.avgScore}%</strong></div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-600" style={{width:`${course.avgScore}%`}} /></div>
            <div className="mt-4 flex items-center justify-between text-sm"><span className="text-slate-500">Completion rate</span><strong>{course.completion}%</strong></div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-sky-300" style={{width:`${course.completion}%`}} /></div>
          </Card>
        ))}
      </div>
    </div>
  )
}
