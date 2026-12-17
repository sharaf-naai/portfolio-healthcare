import { useEffect, useRef, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { logout, useDemo } from '../services/demo'

const Navbar = () => {
  const { session } = useDemo()
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [location])

  return <header className="topbar" onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      button.current?.focus()
    }
  }} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }}>
    <Link className="brand" to="/" aria-label="MindCare home">MindCare</Link>
    <button className="icon menu-toggle" ref={button} aria-expanded={open} aria-controls="menu"
      aria-label="Menu" title="Menu" onClick={() => setOpen(!open)}>
      <img width="22" src={open ? assets.cross_icon : assets.menu_icon} alt="" />
    </button>
    <nav id="menu" className={open ? 'expanded' : ''} onClick={() => setOpen(false)}>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/specialists">Specialists</NavLink>
      <NavLink to="/about">About us</NavLink>
      <NavLink to="/contact">Contact</NavLink>
      {session ? <>
        {session.role === 'patient' ? <>
          <NavLink to="/my-appointments">My appointments</NavLink>
          <NavLink to="/profile">My profile</NavLink>
        </> : <Link to={'/' + session.role}>Dashboard</Link>}
        <button onClick={() => { logout(); navigate('/') }}>Sign out</button>
      </> : <Link className="sign-in" to="/login">Sign in</Link>}
    </nav>
    <Link onFocus={() => setOpen(false)} className="pill primary" to="/specialists">Book appointment</Link>
  </header>
}
export default Navbar
