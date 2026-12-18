import { Link } from 'react-router-dom'

export default function Footer() {
  return <footer className="section">
    <div className="row justify-between">
      <Link className="brand" to="/" aria-label="MindCare home">MindCare</Link>
      <Link to="/about">About us</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/specialist">Specialist portal</Link>
      <Link to="/admin">Admin portal</Link>
      <a href="mailto:hello@example.com">hello@example.com</a>
    </div>
    <p className="muted text-sm mt-5">©︎ MindCare · Demo only. Use fictional details. No real appointments or charges.</p>
  </footer>
}
