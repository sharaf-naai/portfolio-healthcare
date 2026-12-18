import { Link } from 'react-router-dom'
import Header from '../../components/Header'
import SpecialityMenu from '../../components/SpecialityMenu'
import DoctorCards from '../../components/DoctorCards'
import { useDemo } from '../../services/demo'

export default function Home() {
  const { data, session } = useDemo()
  return <>
    <Header />
    <SpecialityMenu />
    <section className="section stack">
      <div className="row justify-between">
        <h2>Meet our specialists</h2>
        <Link className="link" to="/specialists">View all specialists</Link>
      </div>
      <DoctorCards doctors={data.specialists.slice(0,8)} />
    </section>
    <section className="section panel row justify-between account-banner">
      <h2>Manage your appointments</h2>
      <Link className="pill primary" to={!session ? '/register' : session.role === 'patient' ? '/my-appointments' : '/' + session.role}>
        {session ? 'View appointments' : 'Create account'}
      </Link>
    </section>
    <p className="muted text-sm">
      MindCare is a booking demo. Use fictional details only.{' '}
      <a className="link" href="https://www.sharafnaai.dev/projects/mindcare">Read Sharaf Naai’s scheduling case study</a>
    </p>
  </>
}
