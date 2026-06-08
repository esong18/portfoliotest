"use client"

import { Download, MapPin, Mail, Linkedin, Globe } from 'lucide-react'
import { FadeInOnScroll } from '@/components/fade-in-on-scroll'
import { WoodCard } from '@/components/wood-card'
import { FloralDivider, LeafAccent } from '@/components/floral-accents'

const experience = [
  {
    title: 'Lead Product Designer',
    company: 'Bloom Wellness',
    period: '2022 – Present',
    location: 'San Francisco, CA',
    description: 'Leading design for a meditation and wellness app serving 500K+ users. Responsible for product strategy, design system, and mentoring junior designers.',
    highlights: [
      'Increased Day 7 retention by 47% through redesigned onboarding',
      'Built and maintained a comprehensive design system with 200+ components',
      'Led user research initiatives resulting in 3 major product pivots',
    ],
  },
  {
    title: 'Senior UX Designer',
    company: 'Terra Marketplace',
    period: '2020 – 2022',
    location: 'Remote',
    description: 'Designed the end-to-end e-commerce experience for a sustainable marketplace connecting artisans with conscious consumers.',
    highlights: [
      'Designed the complete buyer and seller experience from zero to launch',
      'Created visual sustainability scoring system adopted across the platform',
      'Collaborated with 40+ artisans to understand and address their needs',
    ],
  },
  {
    title: 'Product Designer',
    company: 'Flow Analytics',
    period: '2018 – 2020',
    location: 'New York, NY',
    description: 'Transformed complex analytics dashboards into intuitive, actionable tools for product teams across various industries.',
    highlights: [
      'Redesigned dashboard UI, reducing time-to-insight by 68%',
      'Conducted 40+ user research sessions to inform design decisions',
      'Helped secure 3 enterprise contracts through improved UX',
    ],
  },
]

const education = [
  {
    degree: 'MFA in Interaction Design',
    school: 'School of Visual Arts',
    period: '2016 – 2018',
    location: 'New York, NY',
  },
  {
    degree: 'BA in Psychology',
    school: 'University of California, Berkeley',
    period: '2012 – 2016',
    location: 'Berkeley, CA',
  },
]

const skills = {
  design: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design', 'Design Systems', 'Usability Testing', 'Information Architecture', 'Interaction Design'],
  tools: ['Figma', 'Framer', 'Principle', 'Adobe Creative Suite', 'Notion', 'Miro', 'HTML/CSS', 'Webflow'],
}

export default function ResumePage() {
  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <FadeInOnScroll>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
              <div>
                <h1 className="text-4xl md:text-5xl font-serif font-light text-text-primary mb-2">
                  Sarah Chen
                </h1>
                <p className="text-xl text-text-secondary">
                  Product Designer
                </p>
              </div>
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-sage text-text-primary rounded-full font-medium hover:bg-sage/80 transition-colors duration-300 self-start md:self-auto">
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          </FadeInOnScroll>

          <FadeInOnScroll delay={0.1}>
            <div className="flex flex-wrap gap-4 text-sm text-text-secondary">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                San Francisco, CA
              </span>
              <span className="inline-flex items-center gap-1">
                <Mail className="w-4 h-4" />
                hello@sarahchen.design
              </span>
              <span className="inline-flex items-center gap-1">
                <Linkedin className="w-4 h-4" />
                linkedin.com/in/sarahchen
              </span>
              <span className="inline-flex items-center gap-1">
                <Globe className="w-4 h-4" />
                sarahchen.design
              </span>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      <FloralDivider className="py-4" />

      {/* Summary */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <FadeInOnScroll>
            <p className="text-lg text-text-secondary leading-relaxed">
              Product designer with 6+ years of experience creating user-centered digital experiences. 
              I specialize in transforming complex problems into intuitive, delightful solutions through 
              research-driven design. Passionate about accessibility, sustainability, and crafting 
              products that make a positive impact on people&apos;s lives.
            </p>
          </FadeInOnScroll>
        </div>
      </section>

      <FloralDivider className="py-4" />

      {/* Experience */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <FadeInOnScroll>
            <h2 className="text-2xl font-serif font-light text-text-primary mb-8 flex items-center gap-3">
              <LeafAccent className="w-6 h-6" />
              Experience
            </h2>
          </FadeInOnScroll>

          <div className="space-y-8">
            {experience.map((job, index) => (
              <FadeInOnScroll key={index} delay={index * 0.1}>
                <WoodCard variant={index === 0 ? 'light' : index === 1 ? 'oak' : 'birch'}>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-cream">{job.title}</h3>
                      <p className="text-cream/80">{job.company}</p>
                    </div>
                    <div className="text-sm text-cream/60 md:text-right">
                      <p>{job.period}</p>
                      <p>{job.location}</p>
                    </div>
                  </div>
                  <p className="text-cream/80 mb-4 leading-relaxed">
                    {job.description}
                  </p>
                  <ul className="space-y-2">
                    {job.highlights.map((highlight, hIndex) => (
                      <li key={hIndex} className="flex items-start gap-2 text-cream/80 text-sm">
                        <span className="text-cream/40 mt-1.5">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </WoodCard>
              </FadeInOnScroll>
            ))}
          </div>
        </div>
      </section>

      <FloralDivider className="py-4" />

      {/* Education */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <FadeInOnScroll>
            <h2 className="text-2xl font-serif font-light text-text-primary mb-8 flex items-center gap-3">
              <LeafAccent className="w-6 h-6" />
              Education
            </h2>
          </FadeInOnScroll>

          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <FadeInOnScroll key={index} delay={index * 0.1}>
                <div className="bg-lavender/20 rounded-xl p-6">
                  <h3 className="font-semibold text-text-primary mb-1">{edu.degree}</h3>
                  <p className="text-text-secondary mb-2">{edu.school}</p>
                  <p className="text-sm text-text-secondary/70">
                    {edu.period} • {edu.location}
                  </p>
                </div>
              </FadeInOnScroll>
            ))}
          </div>
        </div>
      </section>

      <FloralDivider className="py-4" />

      {/* Skills */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <FadeInOnScroll>
            <h2 className="text-2xl font-serif font-light text-text-primary mb-8 flex items-center gap-3">
              <LeafAccent className="w-6 h-6" />
              Skills
            </h2>
          </FadeInOnScroll>

          <div className="grid md:grid-cols-2 gap-8">
            <FadeInOnScroll delay={0.1}>
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-4">Design Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.design.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-sage text-text-primary rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInOnScroll>

            <FadeInOnScroll delay={0.2}>
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-4">Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-4 py-2 bg-pink text-text-primary rounded-full text-sm font-medium"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInOnScroll>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-12">
        <FadeInOnScroll>
          <div className="max-w-4xl mx-auto">
            <div className="bg-peach/30 rounded-2xl p-8 md:p-12 text-center border border-peach/20">
              <h2 className="text-2xl md:text-3xl font-serif font-light text-text-primary mb-4">
                Let&apos;s Work Together
              </h2>
              <p className="text-text-secondary mb-6 max-w-lg mx-auto">
                I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              <a
                href="mailto:hello@sarahchen.design"
                className="inline-flex items-center gap-2 px-8 py-4 bg-text-primary text-cream rounded-full font-medium hover:bg-text-primary/90 transition-colors duration-300"
              >
                <Mail className="w-4 h-4" />
                Get in Touch
              </a>
            </div>
          </div>
        </FadeInOnScroll>
      </section>
    </div>
  )
}
