import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import DoctorCards, { Portrait } from '../../components/DoctorCards'
import { book, useDemo } from '../../services/demo'
import { clock, slots, when } from '../../services/schedule'

export default function Booking() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { data, session } = useDemo()
  const doc = data.specialists.find(s => s.id === id?.replace(/^sample-/, ''))
  const [selected, select] = useState<number | undefined>(location.state?.time)
  const [date, setDate] = useState<number>()
  if (!doc) return <Link className="link" to="/specialists">Specialist unavailable. Browse specialists</Link>
  const days = slots(doc, data.visits, session?.role === 'patient' ? session.id : undefined)
  const day = days.find(d => d.times.length && d.date.getTime() === date) ||
    days.find(d => selected && d.times.includes(selected)) || days.find(d => d.times.length)
  const time = selected && day?.times.includes(selected) ? selected : undefined
  const related = data.specialists.filter(s => s.id !== doc.id && s.speciality === doc.speciality).slice(0, 4)

  function confirm() {
    if (!time || !doc) return
    if (session?.role !== 'patient') {
      navigate('/login', {state:{from:{pathname:location.pathname, state:{time}}}})
      return
    }
    const visitId = book(doc.id, time)
    if (!visitId) {
      select(undefined)
      toast.error('That slot is no longer available. Choose another time.')
      return
    }
    navigate('/checkout/' + visitId, { state:{ booked:true } })
  }

  return <>
    <div className="booking">
      <article className="panel stack">
        <Portrait doctor={doc} />
        <span className="tag justify-self-start">Demo profile</span>
        <h1>{doc.name}</h1>
        <p>{doc.speciality === 'Psychologists' ? 'Psychologist' : 'Mental coach'} · {doc.focus}</p>
        <h2>About</h2>
        <p className="muted">{doc.about}</p>
        <strong>Video consultation · 60 minutes · {doc.fee} MAD</strong>
      </article>
      <section className="panel stack">
        <h2>Book an appointment</h2>
        {!day ? <p>No available appointments this week.</p> : <>
          <p>Local time · {Intl.DateTimeFormat().resolvedOptions().timeZone}</p>
          <div className="dates" role="group" aria-label="Choose a date">
            {days.map(d => <button key={d.date.getTime()} className="choice" disabled={!d.times.length}
              aria-pressed={d === day} onClick={() => { setDate(d.date.getTime()); select(undefined) }}>
              {d.date.toLocaleDateString(undefined, { weekday:'short' })}
              <b>{d.date.toLocaleDateString(undefined, { day:'numeric', month:'short' })}</b>
              {!d.times.length && 'Closed'}
            </button>)}
          </div>
          <h3>{day.date.toLocaleDateString(undefined, { dateStyle:'full' })}</h3>
          <div className="times" role="group" aria-label="Choose a time">
            {day.times.map(t => <button key={t} className="choice" aria-pressed={time === t}
              onClick={() => select(t)}>{clock(t)}</button>)}
          </div>
          <div className="review" role="status">
            <strong>{doc.name} · {doc.fee} MAD</strong>
            <p>{time ? when(time) : 'Choose a time to continue.'}</p>
            <p className="muted text-sm">Demo booking only. No real appointment or charge.</p>
          </div>
          <button className="pill primary" onClick={confirm} disabled={!time}>
            {session?.role === 'patient' ? 'Confirm appointment' : 'Sign in to book'}
          </button>
        </>}
      </section>
    </div>
    <section className="section stack">
      <h2>Related specialists</h2>
      <DoctorCards doctors={related} />
    </section>
  </>
}
