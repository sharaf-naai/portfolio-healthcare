import { useState } from 'react'
import PatientForm from '../../components/PatientForm'
import { useDemo } from '../../services/demo'

export default function Patients() {
  const {data} = useDemo()
  const [editing, setEditing] = useState('')
  const [search, setSearch] = useState('')
  const patients = data.patients.filter(p => (p.name + ' ' + p.email).toLowerCase().includes(search.trim().toLowerCase()))
  if (editing) return <PatientForm patient={data.patients.find(p => p.id === editing)} close={() => setEditing('')} />
  return <>
    <div className="row justify-between">
      <h1>Patients</h1>
      <button className="pill primary" onClick={() => setEditing('new')}>Add patient</button>
    </div>
    <label className="max-w-sm">Search by name or email<input type="search" value={search} onChange={e => setSearch(e.target.value)} /></label>
    <div className="records">
      {!patients.length && <p className="p-5">No matching patients.</p>}
      {patients.map(p => <div className="booking-row" key={p.id}>
        <strong>{p.name}</strong><span>{p.email}</span>
        <button className="link" onClick={() => setEditing(p.id)}>Edit patient</button>
      </div>)}
    </div>
  </>
}
