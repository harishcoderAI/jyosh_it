import { useState } from 'react';
import './Contact.css';

const COURSES = ['JavaScript Full Stack', 'Java Full Stack', 'Cloud & DevOps', 'Data Science', 'Not sure yet'];

const INFO = [
  { icon: '📞', label: 'Call Us', value: '6301991472', href: 'tel:6301991472' },
  { icon: '💬', label: 'WhatsApp', value: 'Chat on WhatsApp', href: 'https://wa.me/916301991472' },
  { icon: '🕐', label: 'Working Hours', value: 'Mon – Sat: 9 AM – 7 PM', href: null },
  { icon: '📅', label: 'Free Demo Class', value: 'Book your slot today', href: null },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: '', type: 'general', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setErrors({ ...errors, [e.target.name]: '' });
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required.';
    if (!form.email.trim())   e.email   = 'Email is required.';
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.';
    if (form.phone && !/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Enter a valid 10-digit number.';
    if (!form.message.trim()) e.message = 'Message is required.';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    setLoading(false);
  };

  const reset = () => {
    setSubmitted(false);
    setForm({ name: '', email: '', phone: '', course: '', type: 'general', message: '' });
    setErrors({});
  };

  return (
    <div className="contact-page">

      {/* Hero */}
      <section className="contact-hero">
        <span className="contact-badge">📩 We respond within 2 hours</span>
        <h1>Let's Start Your <span>IT Journey</span></h1>
        <p>Have questions about our courses, fees, or demo classes? Reach out — we are here to guide you every step of the way.</p>
        <div className="contact-hero-btns">
          <a href="tel:6301991472" className="chb-primary">📞 Call Now: 6301991472</a>
          <a href="https://wa.me/916301991472" target="_blank" rel="noreferrer" className="chb-whatsapp">💬 WhatsApp Us</a>
        </div>
      </section>

      {/* Info Cards */}
      <section className="contact-cards-row">
        {INFO.map((item) => (
          <div className="contact-card" key={item.label}>
            <span className="cc-icon">{item.icon}</span>
            <strong>{item.label}</strong>
            {item.href
              ? <a href={item.href} target={item.href.startsWith('http') ? '_blank' : '_self'} rel="noreferrer">{item.value}</a>
              : <span>{item.value}</span>}
          </div>
        ))}
      </section>

      {/* Body */}
      <div className="contact-body">

        {/* Left — Info + Demo */}
        <div className="contact-info">
          <div className="contact-demo-box">
            <div className="cdb-icon">🎓</div>
            <h3>Book a Free Demo Class</h3>
            <p>Not sure which course is right for you? Attend a free live demo session and experience our teaching style before enrolling.</p>
            <ul className="cdb-perks">
              <li>✅ Live interactive session</li>
              <li>✅ No commitment required</li>
              <li>✅ Ask questions directly to mentors</li>
              <li>✅ Get a course roadmap</li>
            </ul>
            <a href="tel:6301991472" className="cdb-btn">📞 Book Demo: 6301991472</a>
          </div>

          <div className="contact-courses-box">
            <h4>Our Courses</h4>
            <div className="cc-list">
              {[
                { icon: '⚡', name: 'JavaScript Full Stack', fee: '₹25,000' },
                { icon: '☕', name: 'Java Full Stack',        fee: '₹30,000' },
                { icon: '☁️', name: 'Cloud & DevOps',        fee: '₹25,000' },
                { icon: '🤖', name: 'Data Science',           fee: '₹25,000' },
              ].map((c) => (
                <div className="cc-item" key={c.name}>
                  <span>{c.icon}</span>
                  <span className="cc-name">{c.name}</span>
                  <span className="cc-fee">{c.fee}</span>
                </div>
              ))}
            </div>
            <p className="cc-free">🎉 JavaScript Full Stack Bootcamp is currently <strong>FREE!</strong></p>
          </div>
        </div>

        {/* Right — Form */}
        <div className="contact-form-box">
          {submitted ? (
            <div className="success-msg">
              <span>🎉</span>
              <h3>Message Received!</h3>
              <p>Thank you <strong>{form.name}</strong>! Our team will contact you within 2 hours on your phone or email.</p>
              <p className="success-sub">Meanwhile, you can also reach us directly at <a href="tel:6301991472">6301991472</a>.</p>
              <button onClick={reset}>Send Another Message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <h2>Send Us a Message</h2>
              <p className="form-sub">Fill in the form and we'll get back to you shortly.</p>

              {/* Enquiry Type */}
              <div className="enquiry-types">
                {[
                  { val: 'general',  label: '💬 General Query' },
                  { val: 'demo',     label: '📅 Book Demo' },
                  { val: 'enroll',   label: '🎓 Enroll Now' },
                  { val: 'support',  label: '🛠️ Support' },
                ].map((t) => (
                  <label key={t.val} className={`eq-type ${form.type === t.val ? 'active' : ''}`}>
                    <input type="radio" name="type" value={t.val} checked={form.type === t.val} onChange={handleChange} />
                    {t.label}
                  </label>
                ))}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" />
                  {errors.name && <span className="field-err">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" />
                  {errors.email && <span className="field-err">{errors.email}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="10-digit mobile" maxLength={10} />
                  {errors.phone && <span className="field-err">{errors.phone}</span>}
                </div>
                <div className="form-group">
                  <label>Interested Course</label>
                  <select name="course" value={form.course} onChange={handleChange}>
                    <option value="">Select a course</option>
                    {COURSES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Message *</label>
                <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us how we can help you..." rows={4} />
                {errors.message && <span className="field-err">{errors.message}</span>}
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading
                  ? <><span className="btn-spinner" /> Sending...</>
                  : 'Send Message ➤'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
