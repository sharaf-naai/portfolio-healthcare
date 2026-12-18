import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

export default function Header() {
  return <section className="hero">
    <div className="intro">
      <h1>Mental health care<br />that fits <span>your life.
        <svg aria-hidden="true" viewBox="0 0 270 20"><path d="M3 16 Q120 -4 264 12 Q158 5 6 19Z" /></svg>
      </span></h1>
      <p>Find a psychologist or mental coach you feel comfortable with and book a time that works for you.</p>
      <Link to="/specialists" className="pill primary featured">Find a specialist <span className="arrow" aria-hidden="true">↗︎</span></Link>
    </div>
    <div className="portrait" aria-hidden="true">
      <svg viewBox="0 0 500 440" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round">
        <path d="M187 100l-26-31m14 53-40-12m69-28-8-35" />
        <path d="M433 198c-8-20-38-8-23 13l24 23 23-25c13-23-20-28-24-11Z" />
        <path d="M54 264q21-4 23-27 2 23 23 27-21 3-23 27-2-24-23-27" fill="white" />
      </svg>
      <img src={assets.appointment_img} alt="" />
    </div>
  </section>
}
