import { useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import { logout, useDemo } from '../services/demo'
import Visits from '../components/Visits'
import Dashboard from '../components/Dashboard'
import ManageSpecialists from '../pages/admin/ManageSpecialists'
import Patients from '../pages/admin/Patients'
import Availability from '../pages/specialist/Availability'
import SpecialistForm from '../components/SpecialistForm'

export default function Workspace({role}: {role:'admin' | 'specialist'}) {
  const [open, setOpen] = useState(false)
  const { data, session } = useDemo()
  const admin = role === 'admin'
  const specialist = data.specialists.find(s => s.id === session?.id)
  const visits = admin ? data.visits : data.visits.filter(v => v.specialistId === session?.id)
  const links = admin ? ['Appointments','Specialists','Patients'] : ['Appointments','Availability','Profile']
  return <>
    <header className="staff-header">
      <Link className="brand" to="/">MindCare</Link>
      <span className="tag">{admin ? 'Admin' : 'Specialist'}</span>
      <button className="pill ml-auto" onClick={logout}>Sign out</button>
    </header>
    <div className="workspace">
      <aside>
        <button className="pill" aria-expanded={open} aria-controls="staff-links" onClick={() => setOpen(!open)}>Menu</button>
        <nav id="staff-links" className={open ? 'expanded' : ''} onClick={() => setOpen(false)}>
          <NavLink end to={'/' + role}>Dashboard</NavLink>
          {links.map(link => <NavLink key={link} to={'/' + role + '/' + link.toLowerCase()}>{link}</NavLink>)}
          <Link to="/">Public site ↗︎</Link>
        </nav>
      </aside>
      <main className="stack">
        <p className="muted text-sm">Demo workspace · {specialist?.name || 'Administrator'} · Changes stay in this browser</p>
        <Routes>
          <Route index element={<Dashboard visits={visits} role={role} />} />
          <Route path="appointments" element={<Visits visits={visits} />} />
          {admin && <>
            <Route path="specialists" element={<ManageSpecialists />} />
            <Route path="patients" element={<Patients />} />
          </>}
          {!admin && specialist && <>
            <Route path="availability" element={<Availability specialist={specialist} />} />
            <Route path="profile" element={<SpecialistForm specialist={specialist} />} />
          </>}
          <Route path="*" element={<h1>Page unavailable for this account</h1>} />
        </Routes>
      </main>
    </div>
  </>
}
