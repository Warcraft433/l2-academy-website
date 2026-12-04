import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Atom,
  BookOpenText,
  Calculator,
  GraduationCap,
  Laptop,
  Layers,
  MessageCircle,
  MessageSquareQuote,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  UserRound,
  UserRoundCheck,
} from 'lucide-react'
import { homeCoursePreviews, whyAcademy } from '../data/academyData.js'
import ParticleWaveCanvas from '../components/ParticleWaveCanvas.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import { testimonialPlaceholders } from '../data/resultsData.js'

const iconMap = {
  UserRoundCheck,
  Laptop,
  Layers,
  TrendingUp,
  Calculator,
  Atom,
  BookOpenText,
}

const heroPillars = [
  { icon: UserRound, title: 'Tuition Options', subtitle: 'Full or selected subjects' },
  { icon: Laptop, title: 'Online Classes', subtitle: '6:00 AM–11:30 PM' },
  { icon: TrendingUp, title: 'Regular Practice', subtitle: 'Syllabus & exam preparation' },
]

export default function HomePage() {
  const [feedbackIndex, setFeedbackIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const currentFeedback = testimonialPlaceholders[feedbackIndex]

  const moveFeedback = (direction) => {
    setFeedbackIndex((index) => (index + direction + testimonialPlaceholders.length) % testimonialPlaceholders.length)
  }

  return (
    <div className="page-home">
      {/* Typography-First Hero with Particle Wave */}
      <section className="hero-section">
        <ParticleWaveCanvas />
        <div className="hero-glow" aria-hidden="true" />

        <div className="container hero-centered">
          <Reveal className="hero-stack">
            <span className="hero-pill-badge">
              <GraduationCap size={15} /> Online &amp; Offline Tuition
            </span>

            <h1 className="hero-title">
              Personalized Learning.
              <span>Confidence That Lasts.</span>
            </h1>

            <p className="hero-subtitle">
              Full subject and individual subject tuition, language classes, and exam-focused programs, with online classes scheduled around the student timetable.
            </p>

            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                <MessageCircle size={16} /> Ask About Tuition
              </Link>
              <Link to="/courses" className="hero-secondary-link">
                Explore subjects <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>

          <Reveal className="hero-pillars" delay={0.08}>
            {heroPillars.map(({ icon: Icon, title, subtitle }) => (
              <div key={title} className="hero-pillar-item">
                <span className="pillar-icon-box">
                  <Icon size={18} strokeWidth={1.9} />
                </span>
                <div>
                  <strong>{title}</strong>
                  <small>{subtitle}</small>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Core Subjects Preview */}
      <section className="section-block">
        <div className="container">
          <SectionHeading
            kicker="Subjects"
            title="Focused support across key subjects"
            subtitle="Explore the classes, subjects, and programs available at L² Academy."
            actionLabel="View All Courses"
            actionTo="/courses"
          />

          <div className="minimal-subject-grid">
            {homeCoursePreviews.map((item, idx) => {
              const Icon = iconMap[item.icon]
              return (
                <Reveal key={item.title} delay={idx * 0.04}>
                  <Link
                    to={`/courses?category=${encodeURIComponent(item.category === 'Other' ? 'All' : item.category)}`}
                    className="minimal-subject-item"
                  >
                    <span className="subject-icon-soft">
                      <Icon size={20} strokeWidth={1.85} />
                    </span>
                    <div className="subject-copy">
                      <h3>{item.title}</h3>
                      <span>{item.subtitle}</span>
                    </div>
                    <ArrowRight size={16} className="subject-arrow" />
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="home-feedback-section" aria-labelledby="home-feedback-title">
        <div className="container home-feedback-layout">
          <div className="home-feedback-intro">
            <span className="section-kicker">Family voices</span>
            <h2 id="home-feedback-title">Feedback belongs at the heart of learning.</h2>
            <p>Approved parent and student feedback will appear here. The current cards are clearly marked previews.</p>
            <Link to="/testimonials" className="callout-link">Browse feedback &amp; gallery <ArrowRight size={15} /></Link>
          </div>
          <div className="home-feedback-view" aria-roledescription="carousel" aria-label="Parent feedback previews">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={currentFeedback.id}
                className="home-feedback-card"
                initial={reduceMotion ? false : { opacity: 0, x: 44, rotateY: -12, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, x: -44, rotateY: 12, scale: 0.97 }}
                transition={{ duration: reduceMotion ? 0 : 0.55, ease: 'easeOut' }}
                aria-live="polite"
              >
                <MessageSquareQuote size={26} className="quote-icon" />
                <span className="placeholder-chip">Preview content</span>
                <p className="testimonial-quote">“{currentFeedback.quote}”</p>
                <div className="testimonial-meta"><strong>{currentFeedback.author}</strong><span>{currentFeedback.role}</span></div>
              </motion.article>
            </AnimatePresence>
            <div className="home-feedback-controls">
              <button type="button" className="carousel-control" aria-label="Previous feedback" onClick={() => moveFeedback(-1)}><ChevronLeft size={19} /></button>
              <span className="carousel-count" aria-live="polite">{feedbackIndex + 1} / {testimonialPlaceholders.length}</span>
              <button type="button" className="carousel-control" aria-label="Next feedback" onClick={() => moveFeedback(1)}><ChevronRight size={19} /></button>
            </div>
          </div>
        </div>
      </section>

      {/* Why L² Academy — Open Editorial Row */}
      <section className="section-block section-hairline">
        <div className="container">
          <SectionHeading
            kicker="The L² Approach"
            title="Designed for calm, clear understanding"
          />

          <div className="editorial-pillars-grid">
            {whyAcademy.map(({ icon, title, text }) => {
              const Icon = iconMap[icon]
              return (
                <div key={title} className="editorial-pillar">
                  <span className="pillar-icon-soft">
                    <Icon size={19} strokeWidth={1.85} />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Concise Links to About & Classes/Results */}
      <section className="section-block section-hairline">
        <div className="container home-split-minimal">
          <Reveal className="editorial-callout">
            <div className="editorial-callout-top">
              <span className="callout-icon"><UserRound size={19} /></span>
              <span className="section-kicker">About L² Academy</span>
            </div>
            <h3>A thoughtful approach to learning</h3>
            <p>Learn about the academy, its teaching approach, and the people behind it.</p>
            <Link to="/about" className="callout-link">
              Meet the Academy <ArrowRight size={15} />
            </Link>
          </Reveal>

          <Reveal className="editorial-callout" delay={0.06}>
            <div className="editorial-callout-top">
              <span className="callout-icon"><BookOpenText size={19} /></span>
              <span className="section-kicker">Classes &amp; Results</span>
            </div>
            <h3>Find the class that fits</h3>
            <p>See class formats, schedules, and the grades and subjects available.</p>
            <Link to="/classes-results" className="callout-link">
              Explore Class Details <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Minimal Enquiry CTA */}
      <section className="section-block">
        <div className="container">
          <Reveal className="minimal-cta-box">
            <div>
              <h2>Ready to discuss your student’s learning goals?</h2>
              <p>Reach out to ask about subjects, timings, or an introductory session.</p>
            </div>
            <Link to="/contact" className="btn btn-primary">
              Enquire Now <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
