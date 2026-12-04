import { useState } from 'react'
import Badge from '../components/Badge'

const input = 'rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200'

export default function Students({ students, setStudents, registrations }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [form, setForm] = useState({ name: '', email: '' })

  const shown = students.filter(
    (s) => (filter === 'All' || s.status === filter) && (s.name + s.email).toLowerCase().includes(query.toLowerCase()),
  )
  const courseCount = (id) => registrations.filter((r) => r.studentId === id && r.status !== 'Cancelled').length

  const add = (e) => {
    e.preventDefault()
    const id = Math.max(0, ...students.map((s) => s.id)) + 1
    setStudents([{ id, ...form, joined: new Date().toISOString().slice(0, 10), status: 'Active' }, ...students])
    setForm({ name: '', email: '' })
  }
  const toggle = (id) => setStudents(students.map((s) => (s.id === id ? { ...s, status: s.status === 'Active' ? 'Inactive' : 'Active' } : s)))
  const remove = (id) => setStudents(students.filter((s) => s.id !== id))

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold text-blue-950">Students</h1>
        <p className="text-slate-500">Add, search, and manage student information.</p>
      </header>

      <form onSubmit={add} className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 md:flex-row">
        <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={`${input} md:flex-1`} />
        <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={`${input} md:flex-1`} />
        <button className="rounded-xl bg-blue-700 px-6 py-2.5 font-semibold text-white hover:bg-blue-800">Add student</button>
      </form>

      <div className="flex flex-col gap-3 md:flex-row">
        <input placeholder="Search by name or email" value={query} onChange={(e) => setQuery(e.target.value)} className={`${input} md:w-80`} />
        <div className="flex gap-2">
          {['All', 'Active', 'Inactive'].map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`rounded-full border px-4 py-2 text-sm font-medium ${filter === f ? 'border-blue-700 bg-blue-700 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>{f}</button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[640px] text-left text-[15px]">
          <thead className="border-b border-slate-200 bg-blue-50 text-sm text-slate-600">
            <tr><th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Joined</th><th className="p-4">Courses</th><th className="p-4">Status</th><th className="p-4"></th></tr>
          </thead>
          <tbody>
            {shown.map((s) => (
              <tr key={s.id} className="border-b border-slate-100 last:border-0">
                <td className="p-4 font-semibold">{s.name}</td>
                <td className="p-4 text-slate-600">{s.email}</td>
                <td className="p-4 text-slate-600">{s.joined}</td>
                <td className="p-4">{courseCount(s.id)}</td>
                <td className="p-4"><Badge>{s.status}</Badge></td>
                <td className="space-x-3 p-4 text-right text-sm">
                  <button onClick={() => toggle(s.id)} className="font-medium text-blue-700 hover:underline">{s.status === 'Active' ? 'Deactivate' : 'Activate'}</button>
                  <button onClick={() => remove(s.id)} className="font-medium text-slate-500 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
            {shown.length === 0 && <tr><td colSpan="6" className="p-8 text-center text-slate-500">No students match your search. Try a different name or filter.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}
