import { Link } from 'react-router-dom'
import { useDemo, updateVisit } from '../../services/demo'
import { nextVisit, when } from '../../services/schedule'
import type { Visit } from '../../services/model'

export default function Appointments() {
  const { data, session } = useDemo()
  const visits = data.visits.filter(v => v.patientId === session?.id)
  const next = nextVisit(visits)
  const others = visits.filter(v => v !== next).sort((a,b) => b.time - a.time)

  function card(visit: Visit) {
    const doc = data.specialists.find(s => s.id === visit.specialistId)
    return <article className="panel row justify-between" key={visit.id}>
      <div className="stack">
        <h3>{when(visit.time)}</h3>
        <p><strong>{doc?.name}</strong> · Video consultation</p>
        <p>{visit.status} · {visit.fee} MAD {visit.payment && ' · Paid by ' + visit.payment + ' (demo)'}</p>
      </div>
      {visit.status === 'Scheduled' && <div className="stack">
        {!visit.payment && <Link className="pill primary" to={'/checkout/' + visit.id}>Pay online</Link>}
        <button className="pill danger" onClick={() => {
          if (confirm('Cancel this demo appointment?')) updateVisit(visit.id, {status:'Cancelled'})
        }}>Cancel appointment</button>
      </div>}
    </article>
  }
  return <section className="stack">
    <h1>My appointments</h1>
    <h2>Next appointment</h2>
    {next ? card(next) : <div className="panel row justify-between">
      No upcoming appointments. <Link className="pill primary" to="/specialists">Find a specialist</Link>
    </div>}
    {others.length > 0 && <h2>Other appointments</h2>}
    {others.map(card)}
  </section>
}
