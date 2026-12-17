import { useState, type FormEvent } from 'react'
import { toast } from 'react-toastify'
import { savePatient } from '../services/demo'
import type { Patient } from '../services/model'

export default function PatientForm({ patient, close }: {patient?:Patient; close:()=>void}) {
  const [error, setError] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const name = String(fields.get('name')).trim()
    if (!name) return setError('Enter a name.')
    try {
      savePatient({
        ...patient, id:patient?.id ?? crypto.randomUUID(), name,
        email:String(fields.get('email')).trim().toLowerCase(), phone:String(fields.get('phone')).trim()
      })
      toast.success('Patient saved')
      close()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save changes.')
    }
  }
  return <form className="panel stack max-w-2xl" onSubmit={submit}>
    <h2>{patient ? 'Edit patient details' : 'Add patient'}</h2>
    <p className="muted">Use fictional information for this browser demo.</p>
    <label>Full name<input name="name" defaultValue={patient?.name} maxLength={80} required /></label>
    <label>Email<input name="email" type="email" defaultValue={patient?.email} required /></label>
    <label>Phone<input name="phone" type="tel" defaultValue={patient?.phone} maxLength={30} /></label>
    {error && <p role="alert" className="danger">{error}</p>}
    <div className="row">
      <button className="pill primary">Save changes</button>
      <button className="pill" type="button" onClick={close}>Cancel</button>
    </div>
  </form>
}
