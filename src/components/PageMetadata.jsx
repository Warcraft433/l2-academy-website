import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const pageMetadata = {
  '/': {
    title: 'L² Academy | Personalized Online & Offline Tuition',
    description: 'Explore personalized tuition, language classes, and exam preparation at L² Academy. Find subjects and class options, then enquire about your student’s needs.',
  },
  '/classes-results': {
    title: 'Classes & Results | L² Academy',
    description: 'See L² Academy class formats, grade ranges, teaching modes, and current class information for online and offline tuition.',
  },
  '/courses': {
    title: 'Courses & Tuition | L² Academy',
    description: 'Browse L² Academy subjects, grade levels, class formats, schedules, and tuition options.',
  },
  '/about': {
    title: 'About L² Academy',
    description: 'Learn about L² Academy’s teaching approach, mission, and the people behind the institution.',
  },
  '/contact': {
    title: 'Contact & Enquire | L² Academy',
    description: 'Contact L² Academy to ask about subjects, schedules, online or offline tuition, and student learning goals.',
  },
  '/testimonials': {
    title: 'Family Feedback & Gallery | L² Academy',
    description: 'Browse L² Academy’s parent and student feedback and view class photos and learning moments.',
  },
}

export default function PageMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const metadata = pageMetadata[pathname] || pageMetadata['/']
    document.title = metadata.title
    let description = document.querySelector('meta[name="description"]')
    if (!description) {
      description = document.createElement('meta')
      description.name = 'description'
      document.head.append(description)
    }
    description.content = metadata.description
    let ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.content = metadata.title
    let ogDescription = document.querySelector('meta[property="og:description"]')
    if (ogDescription) ogDescription.content = metadata.description
  }, [pathname])

  return null
}
