import { assets } from '../../assets/assets'

export default function Contact() {
  return <section className="story panel">
    <img src={assets.contact_image} alt="" />
    <div className="stack">
      <h1>Contact us</h1>
      <h2>Our team</h2>
      <div>
        <a className="link" href="mailto:hello@example.com">hello@example.com</a>
      </div>
      <h2>Careers at MindCare</h2>
      <p>Contact our team for any job requirements.</p>
    </div>
  </section>
}
