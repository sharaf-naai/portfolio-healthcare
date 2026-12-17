import { useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { useDemo } from '../../services/demo'
import { specialityData } from '../../assets/assets'
import { filterDoctors } from '../../services/filterDoctors'
import DoctorCards from '../../components/DoctorCards'

export default function Specialists() {
  const [params, setParams] = useSearchParams()
  const legacy = useParams().speciality
  const speciality = params.get('specialty') ?? legacy ?? ''
  const { data } = useDemo()
  const [search, setSearch] = useState('')
  const results = filterDoctors(data.specialists, speciality, search)
  return <section className="stack pt-5">
    <h1>Find a specialist</h1>
    <label className="max-w-2xl">Search by name, specialty or focus
      <input type="search" value={search} onChange={event => setSearch(event.target.value)}
        placeholder="Try Maya, mental coach or stress" />
    </label>
    <div aria-label="Filter by specialty" role="group" className="row">
      {['', ...specialityData.map(s => s.speciality)].map(value =>
        <button className="pill" key={value} aria-pressed={value === speciality}
          onClick={() => setParams({specialty:value})}>{value || 'All specialists'}</button>)}
      <span role="status" className="muted">{results.length} {results.length === 1 ? 'result' : 'results'}</span>
      {search && <button className="link" onClick={() => setSearch('')}>Clear search</button>}
    </div>
    <DoctorCards doctors={results} />
  </section>
}
