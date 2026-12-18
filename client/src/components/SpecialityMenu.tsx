import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const illustrations = [
  <g key="conversation">
    <path fill="var(--sky)" d="M46 27h21a15 15 0 0 1 15 15v5q0 8-7 13l2 10-14-8H46a15 15 0 0 1-15-15v-5a15 15 0 0 1 15-15Z"/>
    <path fill="white" d="M23 10h23a17 17 0 0 1 17 17v6a17 17 0 0 1-17 17H29L14 60l3-12Q6 44 6 33v-6a17 17 0 0 1 17-17Z"/>
    <path fill="var(--mint)" d="M35 25c-6-10-19-1-10 8l10 9 10-9c9-10-5-18-10-8Z"/>
  </g>,
  <g key="growth">
    <path fill="var(--sky)" d="M43 47Q10 51 9 20q32-1 34 27Z"/>
    <path fill="var(--mint)" d="M44 38Q44 7 78 6q-1 31-34 32Z"/>
    <path d="M44 63V38l18-17M44 48 24 33M19 67q25-17 50 0M28 12h10m-5-5v10M68 48h12m-6-6v12"/>
  </g>,
  <g key="calendar">
    <rect x="12" y="14" width="60" height="50" rx="11" fill="white"/>
    <path fill="var(--sky)" d="M12 30v-5q0-11 11-11h38q11 0 11 11v5Z"/>
    <path d="M28 6v16M55 6v16M24 41h4m8 0h4m-16 11h4m8 0h4"/>
    <circle cx="65" cy="54" r="17" fill="var(--mint)"/>
    <path d="m57 54 6 6 10-12"/>
  </g>
]

export default function SpecialityMenu() {
  return <section className="services" id="speciality" aria-label="Ways to find care">
    {[...specialityData, { speciality:'' }].map(({speciality},i) =>
      <Link className="service" key={speciality} to={speciality ? '/specialists?specialty=' + speciality : '/specialists'}>
        <svg aria-hidden="true" viewBox="0 0 88 76" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{illustrations[i]}</svg>
        {['Psychologists','Mental coaches','All specialists'][i]}
        <span className="arrow" aria-hidden="true">↗︎</span>
      </Link>)}
  </section>
}
