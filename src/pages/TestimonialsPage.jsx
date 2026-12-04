import { Link } from 'react-router-dom'
import { ArrowRight, Image as ImageIcon, MessageSquareQuote } from 'lucide-react'
import { galleryItems, testimonialPlaceholders } from '../data/resultsData.js'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'

export default function TestimonialsPage() {
  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="container">
          <span className="page-kicker">Family Feedback &amp; Class Moments</span>
            <h1>Family Feedback &amp; Gallery</h1>
          <p>
            Read family feedback and browse class photos and learning moments. All content currently shown is sample preview material.
          </p>
        </div>
      </section>

      <nav className="container content-jump-links" aria-label="On this page">
        <a href="#family-feedback">Parent &amp; student feedback</a>
        <a href="#class-gallery">Class photo gallery</a>
      </nav>

      <section className="section-block" id="family-feedback">
        <div className="container">
          <SectionHeading
            kicker="Feedback"
            title="Parent & Student Feedback"
            subtitle="These sample cards preview the layout. Approved family feedback will be published here with permission."
          />
          <div className="two-col-grid">
            {testimonialPlaceholders.map((item) => (
              <Reveal key={item.id} className="surface-card testimonial-card placeholder-card">
                <span className="placeholder-chip">Sample content</span>
                <MessageSquareQuote size={24} className="quote-icon" />
                <p className="testimonial-quote">“{item.quote}”</p>
                <div className="testimonial-meta">
                  <strong>{item.author}</strong>
                  <span>{item.role}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-tinted" id="class-gallery">
        <div className="container">
          <SectionHeading
            kicker="Gallery"
            title="Class Photos & Videos"
            subtitle="Sample stock images are shown only to preview the gallery layout. They are not academy class photos."
          />
          <div className="three-col-grid">
            {galleryItems.map((item) => (
              <Reveal key={item.id} className="gallery-card">
                <div className="gallery-image-wrap">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                  <span className="placeholder-chip"><ImageIcon size={13} /> Sample image</span>
                </div>
                <div className="gallery-card-body">
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="inline-cta-box">
            <div>
              <strong>Want to know more about classes?</strong>
              <span>Ask about subjects, schedules, and tuition options.</span>
            </div>
            <Link to="/contact" className="btn btn-primary">
              Make an Enquiry <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
