import { assets } from '../../assets/assets'

const About = () => {
  return (
    <div className="stack">
      <h1>About us</h1>
      <div className="story panel">
        <img src={assets.about_image} alt="" />
        <div className="stack">
          <p>Welcome to MindCare, your trusted partner in managing your healthcare needs conveniently and efficiently. At MindCare, we understand the challenges individuals face when it comes to scheduling doctor appointments and managing their health records.</p>
          <p>MindCare is committed to excellence in healthcare technology. We continuously strive to enhance our platform, integrating the latest advancements to improve user experience and deliver superior service. Whether you&apos;re booking your first appointment or managing ongoing care, MindCare is here to support you every step of the way.</p>
          <h2>Our vision</h2>
          <p>Our vision at MindCare is to create a seamless healthcare experience for every user. We aim to bridge the gap between patients and healthcare providers, making it easier for you to access the care you need, when you need it.</p>
        </div>
      </div>

      <h2 className="mt-6">Why choose us</h2>
      <div className="services">
        <div className="panel stack">
          <h3>Efficiency</h3>
          <p>Streamlined appointment scheduling that fits into your busy lifestyle.</p>
        </div>
        <div className="panel stack">
          <h3>Convenience</h3>
          <p>Access to a network of trusted healthcare professionals in your area.</p>
        </div>
        <div className="panel stack">
          <h3>Personalization</h3>
          <p >Tailored recommendations and reminders to help you stay on top of your health.</p>
        </div>
      </div>

    </div>
  )
}

export default About
