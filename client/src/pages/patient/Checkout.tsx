import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { useDemo, updateVisit } from '../../services/demo'
import { when } from '../../services/schedule'
import type { Payment } from '../../services/model'

export default function Checkout() {
  const { id } = useParams()
  const { data, session } = useDemo()
  const { state } = useLocation()
  const [method, setMethod] = useState<Payment>('Credit card')
  const visit = data.visits.find(v => v.id === id && v.patientId === session?.id)
  const receipt = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (visit?.payment) receipt.current?.focus()
  }, [visit?.payment])
  const doc = data.specialists.find(s => s.id === visit?.specialistId)
  if (!visit || !doc || visit.status !== 'Scheduled') return <Link className="link" to="/my-appointments">Payment unavailable. View appointments</Link>

  return <section className="checkout">
    <div className="panel stack">
      <span className="tag justify-self-start">Demo checkout</span>
      <h1 ref={receipt} tabIndex={-1}>{visit.payment ? 'Payment made' : 'Payment method'}</h1>
      {visit.payment ? <div className="receipt stack" role="status">
        <span className="checkmark" aria-hidden="true">✓</span>
        <h2>{visit.fee} MAD · {visit.payment}</h2>
        <p>Simulated payment successful. No money was transferred.</p>
        <Link className="pill primary" to="/my-appointments">View my appointments</Link>
      </div> : <>
        <p className="muted">Try a payment method using sample details. You won’t be charged.</p>
        <fieldset className="stack">
          <legend className="sr-only">Choose a payment method</legend>
          {(['Credit card','PayPal'] as const).map(option =>
            <label className="pay-option" key={option}>
              <input type="radio" name="payment" value={option} checked={method === option} onChange={() => setMethod(option)} />
              <span className="grow">{option}</span>
              {option === 'PayPal' ? <i className="paypal" aria-hidden="true">PayPal</i> :
                <svg width="32" height="24" viewBox="0 0 32 24" aria-hidden="true">
                  <rect x="1" y="1" width="30" height="22" rx="5" fill="currentColor"/>
                  <path d="M1 8h30M6 17h8" stroke="white" strokeWidth="3"/>
                </svg>}
            </label>)}
        </fieldset>
        <div className="review" role="status">{method === 'PayPal' ? 'Demo PayPal · patient@example.com' : 'Demo card · •••• •••• •••• 4242'}</div>
        <button className="pill primary" onClick={() => updateVisit(visit.id, {payment:method})}>Process payment · {visit.fee} MAD</button>
        <Link className="link" to="/my-appointments">Pay later</Link>
      </>}
    </div>
    <div className="panel stack">
      <h2>{state?.booked ? 'Appointment booked' : 'Appointment summary'}</h2>
      <div className="row">
        {doc.portrait > 0 && <img className="avatar" src={'/portraits/doc' + doc.portrait + '.png'} alt="" />}
        <strong>{doc.name}</strong>
      </div>
      <div><strong>{when(visit.time)}</strong><p className="muted">Video consultation · 60 minutes</p></div>
      <hr />
      <div className="row justify-between"><strong>Total</strong><h3>{visit.fee} MAD</h3></div>
    </div>
  </section>
}
