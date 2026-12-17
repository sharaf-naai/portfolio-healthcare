import { Link } from 'react-router-dom'
import { useDemo } from '../services/demo'
import type { Visit } from '../services/model'
import Visits from './Visits'

export default function Dashboard({visits, role}: {visits:Visit[]; role:'admin'|'specialist'}) {
  const {data} = useDemo()
  const upcoming = visits.filter(v => v.status === 'Scheduled' && v.time >= Date.now()).sort((a,b) => a.time - b.time)
  const earnings = visits.reduce((sum,v) => sum + (v.status === 'Completed' && v.payment ? v.fee : 0),0)
  return <>
    <div className="row justify-between">
      <h1>Dashboard</h1>
      <p>{new Date().toLocaleDateString(undefined, {dateStyle:'full'})}</p>
    </div>
    <dl className="metrics">
      <div><dt>Appointments</dt><dd>{visits.length}</dd></div>
      <div><dt>Upcoming</dt><dd>{upcoming.length}</dd></div>
      <div><dt>Patients</dt><dd>{role === 'admin' ? data.patients.length : new Set(visits.map(v => v.patientId)).size}</dd></div>
      {role === 'admin' ? <div><dt>Specialists</dt><dd>{data.specialists.length}</dd></div> :
        <div><dt>Demo earnings</dt><dd>{earnings} MAD</dd></div>}
    </dl>
    <div className="row justify-between">
      <h2>Upcoming appointments</h2>
      <Link className="link" to={'/' + role + '/appointments'}>View all appointments</Link>
    </div>
    <Visits visits={upcoming.slice(0,5)} compact />
  </>
}
