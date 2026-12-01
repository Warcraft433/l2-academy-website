import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Calendar, Clock, Laptop, Sparkles, Users } from 'lucide-react'
import { courseCategories, coursesList, institutionDetails, mathStrengthPoints } from '../data/coursesData.js'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'

function courseEnquiryUrl(course) {
  const mode = course.mode.startsWith('Offline')
    ? 'Offline Mathematics Tuition'
    : 'Online Tuition'
  const params = new URLSearchParams({ course: course.title, mode })
  return `/contact?${params.toString()}`
}

export default function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || 'All'
  const [activeCategory, setActiveCategory] = useState(
    courseCategories.includes(initialCategory) ? initialCategory : 'All'
  )

  useEffect(() => {
    const paramCat = searchParams.get('category')
    if (paramCat && courseCategories.includes(paramCat)) {
      setActiveCategory(paramCat)
    }
  }, [searchParams])

  const filteredCourses =
    activeCategory === 'All'
      ? coursesList
      : coursesList.filter((course) => course.category === activeCategory)

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    if (category === 'All') {
      setSearchParams({})
    } else {
      setSearchParams({ category })
    }
  }

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="container">
          <span className="page-kicker">Subjects &amp; Tuition Details</span>
          <h1>Courses &amp; Tuition Details</h1>
          <p>
            Full subject and individual subject tuition, language classes, and additional programs. The details below follow the academy’s current course information.
          </p>
        </div>
      </section>

      {/* Teaching method based on the supplied institution details */}
      <section className="section-block section-tinted">
        <div className="container">
          <Reveal className="math-spotlight-card">
            <div className="math-spotlight-intro">
              <span className="pill-badge">
                <Sparkles size={14} /> Teaching Method
              </span>
              <h2>Syllabus coverage, practice, and exam preparation.</h2>
              <p>
                Tuition includes syllabus coverage, question paper practice, and exam preparation. Online class times are arranged around the student’s timetable.
              </p>
            </div>
            <div className="math-points-grid">
              {mathStrengthPoints.map((pt) => (
                <div key={pt.title} className="math-point-item">
                  <h3>{pt.title}</h3>
                  <p>{pt.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Subject Categories & Tuition Details */}
      <section className="section-block">
        <div className="container">
          <SectionHeading
            title="Courses & Tuition Details"
            subtitle="Classes are 1.5 hours long, with a minimum of two classes per week. Fees depend on the number of classes."
          />

          <div className="category-filter-bar" role="tablist" aria-label="Filter courses by subject">
            {courseCategories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="courses-detail-grid">
            {filteredCourses.map((course) => (
              <Reveal key={course.id} className={`course-detail-card ${course.highlight ? 'is-featured' : ''}`}>
                <div className="course-detail-top">
                  <span className="course-cat-tag">{course.category}</span>
                  {course.highlight && <span className="core-tag">Available</span>}
                </div>
                <h3>{course.title}</h3>
                <p className="course-grade">{course.gradeLevel}</p>
                <p className="course-desc">{course.description}</p>

                <dl className="course-specs">
                  <div>
                    <dt><Laptop size={14} /> Mode</dt>
                    <dd>{course.mode}</dd>
                  </div>
                  <div>
                    <dt><Users size={14} /> Format</dt>
                    <dd>{course.format}</dd>
                  </div>
                  <div>
                    <dt><Clock size={14} /> Duration &amp; Timings</dt>
                    <dd>{course.duration} · {course.timings}</dd>
                  </div>
                  <div>
                    <dt><Calendar size={14} /> Schedule</dt>
                    <dd>{course.schedule}</dd>
                  </div>
                </dl>

                <Link
                  to={courseEnquiryUrl(course)}
                  className="btn btn-primary btn-sm course-enquire-btn"
                >
                  Enquire / Join <ArrowRight size={15} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-tinted">
        <div className="container">
          <SectionHeading
            title="Academy Details"
            subtitle="Additional teaching and qualification information supplied by the institution."
          />
          <div className="courses-detail-grid">
            {institutionDetails.map((item) => (
              <div key={item.label} className="surface-card">
                <span className="course-cat-tag">{item.label}</span>
                <p className="card-muted" style={{ marginTop: '8px' }}>{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
