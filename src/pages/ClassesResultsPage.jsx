import { Link } from 'react-router-dom'
import { ArrowRight, Camera, CheckCircle2, Image as ImageIcon } from 'lucide-react'
import {
  classesOfferedSummary,
  galleryItems,
  teachingModes,
} from '../data/resultsData.js'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'

export default function ClassesResultsPage() {
  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="container">
          <span className="page-kicker">Classes &amp; Evidence of Teaching</span>
          <h1>Classes &amp; Student Results</h1>
          <p>
            An overview of the academy’s current class formats, grade ranges, and tuition options.
          </p>
        </div>
      </section>

      {/* Teaching Modes (Online & Offline) */}
      <section className="section-block">
        <div className="container">
          <SectionHeading
            title="How Classes Are Conducted"
            subtitle="Online classes are scheduled around the student timetable. Offline classes are Mathematics only, at the academy location."
          />
          <div className="two-col-grid">
            {teachingModes.map((mode) => (
              <Reveal key={mode.title} className="surface-card">
                <span className="pill-badge">{mode.badge}</span>
                <h3>{mode.title}</h3>
                <p className="card-muted">{mode.description}</p>
                <ul className="check-list">
                  {mode.points.map((pt) => (
                    <li key={pt}>
                      <CheckCircle2 size={16} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Classes Offered Summary */}
      <section className="section-block section-tinted">
        <div className="container">
          <SectionHeading
            title="Classes Offered"
            subtitle="The current grade ranges and study options provided by the academy."
            actionLabel="View Subject Details"
            actionTo="/courses"
          />
          <div className="four-col-grid">
            {classesOfferedSummary.map((item, i) => (
              <Reveal key={item.stage} delay={i * 0.05} className="surface-card">
                <span className="stage-tag">{item.stage}</span>
                <h3>{item.grades}</h3>
                <p className="card-muted">{item.focus}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Classroom & Online Class Gallery */}
      <section className="section-block">
        <div className="container">
          <SectionHeading
            title="Classroom & Online Session Gallery"
            subtitle="Sample stock images are shown only to preview the gallery. They are not L² Academy class photos."
          />
          <div className="three-col-grid">
            {galleryItems.map((item) => (
              <Reveal key={item.id} className="gallery-card">
                <div className="gallery-image-wrap">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                  {item.isPlaceholder && (
                    <span className="placeholder-chip">
                      <Camera size={13} /> Sample image
                    </span>
                  )}
                </div>
                <div className="gallery-card-body">
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-tinted">
        <div className="container">
          <SectionHeading
            title="Testimonials & Learning Moments"
            subtitle="Preview the separate feedback and photo section. Sample content is clearly marked until real, approved material is provided."
            actionLabel="View Prototype"
            actionTo="/testimonials"
          />
          <div className="inline-cta-box">
            <div className="inline-cta-copy">
              <ImageIcon size={22} />
              <div>
                <strong>Want to see if L² Academy fits your child?</strong>
                <span>Ask about subjects, schedules, and tuition options.</span>
              </div>
            </div>
            <Link to="/contact" className="btn btn-primary">
              Book an Enquiry <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
