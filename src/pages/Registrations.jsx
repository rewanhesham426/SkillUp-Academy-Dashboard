import { useState } from 'react'
import Badge from '../components/Badge'
import { courses } from '../data/mock'

const select = 'rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200'

export default function Registrations({ students, registrations, setRegistrations }) {
  const [status, setStatus] = useState('All')
  const [course, setCourse] = useState('All')

  const nameOf = (id) => students.find((s) => s.id === id)?.name ?? 'Deleted student'
  const shown = registrations
    .filter((r) => (status === 'All' || r.status === status) && (course === 'All' || r.course === course))
    .sort((a, b) => b.date.localeCompare(a.date))

  const setRegStatus = (id, value) => setRegistrations(registrations.map((r) => (r.id === id ? { ...r, status: value } : r)))

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold text-blue-950">Course registrations</h1>
        <p className="text-slate-500">Track who registered for what, and update payment status.</p>
      </header>

      <div className="flex flex-col gap-3 md:flex-row">
        <select value={course} onChange={(e) => setCourse(e.target.value)} className={select} aria-label="Filter by course">
          <option value="All">All courses</option>
          {courses.map((c) => <option key={c.title}>{c.title}</option>)}
        </select>
        <div className="flex flex-wrap gap-2">
          {['All', 'Paid', 'Pending', 'Cancelled'].map((s) => (
            <button key={s} onClick={() => setStatus(s)} className={`rounded-full border px-4 py-2 text-sm font-medium ${status === s ? 'border-blue-700 bg-blue-700 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>{s}</button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[620px] text-left text-[15px]">
          <thead className="border-b border-slate-200 bg-blue-50 text-sm text-slate-600">
            <tr><th className="p-4">Student</th><th className="p-4">Course</th><th className="p-4">Date</th><th className="p-4">Status</th><th className="p-4">Update</th></tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id} className="border-b border-slate-100 last:border-0">
                <td className="p-4 font-semibold">{nameOf(r.studentId)}</td>
                <td className="p-4 text-slate-600">{r.course}</td>
                <td className="p-4 text-slate-600">{r.date}</td>
                <td className="p-4"><Badge>{r.status}</Badge></td>
                <td className="p-4">
                  <select value={r.status} onChange={(e) => setRegStatus(r.id, e.target.value)} className={`${select} py-1.5 text-sm`} aria-label="Change status">
                    <option>Paid</option><option>Pending</option><option>Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
            {shown.length === 0 && <tr><td colSpan="5" className="p-8 text-center text-slate-500">No registrations match these filters.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}
