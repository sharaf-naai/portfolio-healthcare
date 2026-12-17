import { useState } from 'react'
import SpecialistForm from '../../components/SpecialistForm'
import { saveSpecialist, useDemo } from '../../services/demo'
import { filterDoctors } from '../../services/filterDoctors'

export default function ManageSpecialists() {
  const {data} = useDemo()
  const [editing, setEditing] = useState('')
  const [search, setSearch] = useState('')
  const results = filterDoctors(data.specialists, undefined, search)
  if (editing) return <SpecialistForm specialist={data.specialists.find(s => s.id === editing)} close={() => setEditing('')} />
  return <>
    <div className="row justify-between">
      <h1>Specialists</h1>
      <button className="pill primary" onClick={() => setEditing('new')}>Add specialist</button>
    </div>
    <label className="max-w-sm">Search specialists<input type="search" value={search} onChange={e => setSearch(e.target.value)} /></label>
    <div className="records">
      {!results.length && <p className="p-5">No matching specialists.</p>}
      {results.map(s => <div className="booking-row" key={s.id}>
        <div><strong>{s.name}</strong><p>{s.speciality} · {s.fee} MAD</p></div>
        <label className="row min-h-11">
          <input type="checkbox" checked={s.active} aria-label={s.name + ' available'}
            onChange={e => saveSpecialist({...s,active:e.target.checked})} />Available
        </label>
        <button className="link" onClick={() => setEditing(s.id)}>Edit specialist</button>
      </div>)}
    </div>
  </>
}
