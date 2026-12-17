import { useState, type FormEvent } from 'react'
import { toast } from 'react-toastify'
import { saveSpecialist } from '../../services/demo'
import type { Specialist } from '../../services/model'

export default function Availability({specialist}: {specialist:Specialist}) {
  const [error, setError] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const days = fields.getAll('day').map(Number)
    const start = Number(fields.get('start'))
    const end = Number(fields.get('end'))
    if (start >= end) return setError('Choose a closing time after the opening time.')
    if (!days.length) return setError('Choose at least one working day.')
    saveSpecialist({...specialist, days, start, end})
    setError('')
    toast.success('Working hours saved')
  }

  const hours = Array.from({length:24}, (_,i) => i)
  return <form className="panel stack max-w-3xl" onSubmit={submit}>
    <h1>Availability</h1>
    <p className="muted">Local time · {Intl.DateTimeFormat().resolvedOptions().timeZone}. Changes apply to new bookings only.</p>
    {!specialist.active && <p className="review">An administrator has paused new bookings.</p>}
    <fieldset>
      <legend className="font-semibold">Working days</legend>
      <div className="row mt-3">
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((day,index) =>
          <label className="row choice" key={day}>
            <input type="checkbox" name="day" value={index} defaultChecked={specialist.days.includes(index)} />{day}
          </label>)}
      </div>
    </fieldset>
    <div className="row">
      <label>Opening time<select name="start" defaultValue={specialist.start}>
        {hours.map(h => <option key={h} value={h}>{h}:00</option>)}
      </select></label>
      <label>Closing time<select name="end" defaultValue={specialist.end}>
        {hours.map(h => <option key={h} value={h+1}>{h+1}:00</option>)}
      </select></label>
    </div>
    {error && <p className="danger" role="alert">{error}</p>}
    <button className="pill primary justify-self-start">Save working hours</button>
  </form>
}
