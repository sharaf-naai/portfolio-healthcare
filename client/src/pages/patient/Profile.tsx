import { useState } from 'react'
import PatientForm from '../../components/PatientForm'
import { useDemo } from '../../services/demo'

export default function Profile() {
  const { data, session } = useDemo()
  const [editing, setEditing] = useState(false)
  const patient = data.patients.find(p => p.id === session?.id)
  if (!patient) return <p>Patient unavailable. Sign in again.</p>
  return <section className="stack max-w-2xl mx-auto">
    <h1>My profile</h1>
    {editing ? <PatientForm patient={patient} close={() => setEditing(false)} /> :
      <div className="panel stack">
        <h2>{patient.name}</h2>
        <p>Email · {patient.email}</p>
        <p>Phone · {patient.phone || 'Not provided'}</p>
        <button className="pill primary justify-self-start" onClick={() => setEditing(true)}>Edit profile</button>
      </div>}
  </section>
}
