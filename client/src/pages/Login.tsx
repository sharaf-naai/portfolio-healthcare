import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { login } from '../services/demo'
import type { Role } from '../services/model'

export default function Login({role, register = false}: {role: Role; register?: boolean}) {
  const navigate = useNavigate()
  const location = useLocation()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const staff = role !== 'patient'
  const title = register ? 'Create patient account' : role[0].toUpperCase() + role.slice(1) + ' sign in'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const fields = new FormData(event.currentTarget)
    setPending(true)
    setError('')
    try {
      await login(role, String(fields.get('username')), String(fields.get('password')),
        register ? String(fields.get('name')) : undefined)
      const from = location.state?.from
      if (!staff) navigate(from?.pathname || '/my-appointments', { replace:true, state:from?.state })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.')
    } finally {
      setPending(false)
    }
  }

  return <form className="auth" onSubmit={submit}>
    {staff && <Link className="brand" to="/">MindCare</Link>}
    <h1>{title}</h1>
    {register ? <p className="review">Use fictional details and a demo password. This account stays in your browser.</p> :
      <div className="review"><strong>Demo access</strong><p>Use <b>{role}</b> for both username and password.</p></div>}
    {register && <label>Full name<input name="name" autoComplete="name" maxLength={80} required /></label>}
    <label>{register ? 'Email' : staff ? 'Username' : 'Username or email'}
      <input name="username" type={register ? 'email' : 'text'} autoComplete="username" required />
    </label>
    <label>Password<input name="password" type="password" minLength={register ? 8 : 1}
      autoComplete={register ? 'new-password' : 'current-password'} required /></label>
    {error && <p role="alert" className="danger">{error}</p>}
    <button className="pill primary" disabled={pending}>{pending ? 'Please wait…' : register ? 'Create account' : 'Sign in'}</button>
    {!staff && <Link className="link" state={location.state} to={register ? '/login' : '/register'}>
      {register ? 'Already registered? Sign in' : 'Create an account'}
    </Link>}
    <div className="row justify-center text-sm">
      {role !== 'patient' && <Link className="link" to="/login">Patient portal</Link>}
      {role !== 'specialist' && <Link className="link" to="/specialist">Specialist portal</Link>}
      {role !== 'admin' && <Link className="link" to="/admin">Admin portal</Link>}
    </div>
  </form>
}
