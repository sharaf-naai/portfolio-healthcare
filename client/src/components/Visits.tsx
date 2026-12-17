import { useState } from 'react'
import { toast } from 'react-toastify'
import { useDemo, updateVisit } from '../services/demo'
import { when } from '../services/schedule'
import type { Visit } from '../services/model'

export default function Visits({visits, compact = false}: {visits:Visit[]; compact?:boolean}) {
  const { data, session } = useDemo()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const admin = session?.role === 'admin'
  const rows = visits.map(visit => ({
    visit,
    patient:data.patients.find(p => p.id === visit.patientId)?.name,
    specialist:data.specialists.find(s => s.id === visit.specialistId)?.name
  })).filter(({visit,patient,specialist}) =>
    (!status || status === visit.status) && [patient,specialist].some(name => name?.toLowerCase().includes(query.toLowerCase().trim())))
  if (!compact) rows.sort((a,b) => b.visit.time - a.visit.time)

  function change(visit: Visit, status: 'Completed' | 'Cancelled') {
    if (!confirm((status === 'Cancelled' ? 'Cancel' : 'Complete') + ' the appointment on ' + when(visit.time) + '?')) return
    if (updateVisit(visit.id,{status})) toast.success('Appointment ' + status.toLowerCase())
  }

  return <>
    {!compact && <>
      <h1>Appointments</h1>
      <div className="row">
        <label>Search appointments<input type="search" placeholder={admin ? 'Patient or specialist' : 'Patient name'}
          value={query} onChange={e => setQuery(e.target.value)} /></label>
        <label>Status<select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">All statuses</option><option>Scheduled</option><option>Completed</option><option>Cancelled</option>
        </select></label>
        <span role="status">{rows.length} results</span>
      </div>
    </>}
    {!rows.length ? <p className="panel">No {compact ? 'upcoming' : 'matching'} appointments.</p> :
      <div className="records" role="region" tabIndex={0} aria-label="Appointments">
        <table>
          <thead><tr><th>Patient</th><th>Date and time</th>{admin && <th>Specialist</th>}<th>Payment</th><th>Fee</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>{rows.map(({visit,patient,specialist}) => <tr key={visit.id}>
            <th scope="row">{patient}</th>
            <td data-label="When">{when(visit.time)}</td>
            {admin && <td data-label="Specialist">{specialist}</td>}
            <td data-label="Payment">{visit.payment || 'Unpaid'}</td>
            <td data-label="Fee">{visit.fee} MAD</td>
            <td data-label="Status" className={visit.status === 'Completed' ? 'success' : visit.status === 'Cancelled' ? 'danger' : ''}>{visit.status}</td>
            <td>{visit.status === 'Scheduled' ? <div className="row">
              {!admin && <button className="link" onClick={() => change(visit, 'Completed')}>Complete</button>}
              <button className="link danger" onClick={() => change(visit, 'Cancelled')}>Cancel</button>
            </div> : '—'}</td>
          </tr>)}</tbody>
        </table>
      </div>}
  </>
}
