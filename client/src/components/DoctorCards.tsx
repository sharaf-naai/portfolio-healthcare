import { Link } from 'react-router-dom'
import type { Specialist } from '../services/model'

export function Portrait({doctor}: {doctor: Specialist}) {
  return doctor.portrait ? <img src={'/portraits/doc' + doctor.portrait + '.png'} alt="" loading="lazy" /> :
    <div className="initial" aria-hidden="true">{doctor.name.charAt(0)}</div>
}

export default function DoctorCards({ doctors }: {doctors: Specialist[]}) {
  if (!doctors.length) return <p role="status">No matching specialists. Try a different name or specialty.</p>
  return <div className="cards">
    {doctors.map(doc => <Link key={doc.id} to={'/specialists/' + doc.id} className="specialist">
      <span className="tag">Demo profile</span>
      <Portrait doctor={doc} />
      <div className="p-5">
        <h3>{doc.name}</h3>
        <p className="muted">{doc.speciality === 'Psychologists' ? 'Psychologist' : 'Mental coach'}</p>
        <p className="mt-3 text-sm">{doc.focus}</p>
        <div className="row justify-between mt-4 text-sm">
          <span className={doc.active ? 'success' : 'muted'}>{doc.active ? 'Available' : 'Unavailable'}</span>
          <strong>{doc.fee} MAD</strong>
        </div>
      </div>
    </Link>)}
  </div>
}
