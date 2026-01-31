import { useState } from 'react'
import AnimatedSection from './AnimatedSection'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('ধন্যবাদ! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।')
    setForm({ name: '', phone: '', message: '' })
  }

  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <AnimatedSection>
          <h2>যোগাযোগ করুন</h2>
          <p className="contact-lead">
            অর্ডার বা কোনো প্রশ্ন থাকলে নিচের ফর্ম পূরণ করুন অথবা ফোন করুন।
          </p>
        </AnimatedSection>
        <div className="contact-grid">
          <AnimatedSection className="contact-info">
            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <strong>ঠিকানা</strong>
                <p>পটিয়া তালতলা রাস্তার মোড়</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">📞</span>
              <div>
                <strong>ফোন</strong>
                <p>০১৮৩৪-১২৩৪৫৬</p>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection>
            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="আপনার নাম"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="মোবাইল নম্বর"
                value={form.phone}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder="বার্তা লিখুন..."
                rows="4"
                value={form.message}
                onChange={handleChange}
              />
              <button type="submit">পাঠান</button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
