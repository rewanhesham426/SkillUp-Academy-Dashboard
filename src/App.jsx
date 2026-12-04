import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Students from './pages/Students'
import Registrations from './pages/Registrations'
import Courses from './pages/Courses'
import Analytics from './pages/Analytics'
import { initialStudents, initialRegistrations } from './data/mock'

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [students, setStudents] = useState(initialStudents)
  const [registrations, setRegistrations] = useState(initialRegistrations)

  return (
    <div className="min-h-screen md:flex">
      <Sidebar page={page} setPage={setPage} />
      <main className="min-w-0 flex-1 p-5 md:p-8">
        {page === 'dashboard' && <Dashboard students={students} registrations={registrations} />}
        {page === 'students' && <Students students={students} setStudents={setStudents} registrations={registrations} />}
        {page === 'registrations' && <Registrations students={students} registrations={registrations} setRegistrations={setRegistrations} />}
        {page === 'courses' && <Courses />}
        {page === 'analytics' && <Analytics students={students} registrations={registrations} />}
      </main>
    </div>
  )
}
