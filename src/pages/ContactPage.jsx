import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { academy } from '../data/academyData.js'
import { coursesList } from '../data/coursesData.js'
import Reveal from '../components/Reveal.jsx'

export default function ContactPage() {
  const [searchParams] = useSearchParams()
  const preselectedCourse = searchParams.get('course') || ''
  const requestedMode = searchParams.get('mode')
  const preselectedMode = requestedMode === 'Offline Mathematics Tuition'
    ? requestedMode
    : 'Online Tuition'

  const [form, setForm] = useState({
    parentName: '',
    phone: '',
    grade: '',
    course: preselectedCourse,
    mode: preselectedMode,
    message: '',
  })
  const [status, setStatus] = useState(null)

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      ...(preselectedCourse ? { course: preselectedCourse } : {}),
      mode: preselectedMode,
    }))
  }, [preselectedCourse, preselectedMode])

  const whatsappDigits = academy.whatsappNumber.replace(/\D/g, '')
  const whatsappLabel =
    academy.whatsappDisplay &&
    !/to be added|coming soon/i.test(academy.whatsappDisplay)
      ? academy.whatsappDisplay
      : academy.whatsappNumber
  const whatsappHref = whatsappDigits
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        'Hello L² Academy, I would like to enquire about tuition.'
      )}`
    : null

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }))
    setStatus(null)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return

    if (!academy.email) {
      setStatus({
        type: 'info',
        text: 'Enquiry details validated. Contact details have not been provided yet, so direct delivery is not configured.',
      })
      return
    }

    const subject = encodeURIComponent(`L² Academy Enquiry — ${form.parentName}`)
    const body = encodeURIComponent(
      `Parent Name: ${form.parentName}\nContact Number: ${form.phone}\nStudent Class/Grade: ${form.grade}\nCourse / Subject: ${form.course || 'General Enquiry'}\nPreferred Mode: ${form.mode}\n\nMessage:\n${form.message}`
    )
    window.location.href = `mailto:${academy.email}?subject=${subject}&body=${body}`
    setStatus({
      type: 'success',
      text: 'Your email app should open with this enquiry prefilled. Please send the draft there to reach L² Academy.',
    })
  }

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="container">
          <span className="page-kicker">Parents &amp; Students</span>
          <h1>Contact &amp; Enquiry</h1>
          <p>
            Ask about available subjects, class schedules, online and offline options, or fees.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="container contact-page-grid">
          {/* Left Column: Direct Contact */}
          <Reveal className="contact-info-stack">
            <div className="surface-card whatsapp-highlight-card">
              <span className="pill-badge">Fastest on Mobile</span>
              <h2>Chat on WhatsApp</h2>
              <p className="card-muted">
                Have a question about subjects, class timings, or tuition fees?
              </p>
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-full"
                >
                  <MessageCircle size={18} /> Message on WhatsApp
                </a>
              ) : (
                <div className="placeholder-notice">
                  <MessageCircle size={18} />
                  <span>{academy.whatsappDisplay}</span>
                </div>
              )}
              {whatsappHref && (
                <a
                  className="whatsapp-number-link"
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  {whatsappLabel}
                </a>
              )}
            </div>

            <div className="surface-card contact-details-card">
              <h3>Academy Contact Details</h3>
              <ul className="contact-detail-list">
                <li>
                  <Phone size={18} />
                  <div>
                    <small>Phone</small>
                    {academy.phone ? (
                      <a href={`tel:${academy.phone.replace(/[^+0-9]/g, '')}`}>
                        {academy.phoneDisplay || academy.phone}
                      </a>
                    ) : (
                      <strong>{academy.phoneDisplay}</strong>
                    )}
                  </div>
                </li>
                <li>
                  <Mail size={18} />
                  <div>
                    <small>Email</small>
                    <strong>{academy.email || academy.emailDisplay}</strong>
                  </div>
                </li>
                <li>
                  <MapPin size={18} />
                  <div>
                    <small>Location</small>
                    <strong>{academy.location}</strong>
                  </div>
                </li>
              </ul>
            </div>

          </Reveal>

          {/* Right Column: Parent-Friendly Enquiry Form */}
          <Reveal className="surface-card enquiry-form-card" delay={0.08}>
            <h2>Send an Enquiry</h2>
            <p className="card-muted">
              Fill in a few details below and we will get back to you regarding the student’s class and learning needs.
            </p>

            <form className="enquiry-form" onSubmit={handleSubmit}>
              <div className="form-row-2">
                <label className="form-field">
                  <span>Parent / Guardian Name *</span>
                  <input
                    name="parentName"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    placeholder="Enter your name"
                    value={form.parentName}
                    onChange={handleChange}
                  />
                </label>

                <label className="form-field">
                  <span>Contact Number *</span>
                  <input
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    pattern="[+0-9\\s.\\-\\(\\)]{7,20}"
                    title="Enter a valid phone number"
                    placeholder="Mobile / WhatsApp number"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </label>
              </div>

              <div className="form-row-2">
                <label className="form-field">
                  <span>Student Class / Grade *</span>
                  <input
                    name="grade"
                    type="text"
                    required
                    placeholder="e.g. Class 8, +1, Engineering"
                    value={form.grade}
                    onChange={handleChange}
                  />
                </label>

                <label className="form-field">
                  <span>Tuition Mode</span>
                  <select name="mode" value={form.mode} onChange={handleChange}>
                    <option value="Online Tuition">Online Tuition</option>
                    <option value="Offline Mathematics Tuition">Offline Mathematics Tuition</option>
                    <option value="Open to Either">Open to Either</option>
                  </select>
                </label>
              </div>

              <label className="form-field">
                <span>Course / Subject of Interest</span>
                <select name="course" value={form.course} onChange={handleChange}>
                  <option value="">Select a subject or course</option>
                  {coursesList.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                  <option value="General Enquiry">General Enquiry / Multiple Subjects</option>
                </select>
              </label>

              <label className="form-field">
                <span>Message (Optional)</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Share preferred timings, syllabus/board, or any specific learning goals..."
                  value={form.message}
                  onChange={handleChange}
                />
              </label>

              <button type="submit" className="btn btn-primary btn-full">
                Submit Enquiry <Send size={16} />
              </button>

              {status && (
                <p className={`form-feedback form-feedback--${status.type}`} role="status">
                  {status.text}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
