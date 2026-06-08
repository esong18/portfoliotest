"use client"

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FadeInOnScroll } from '@/components/fade-in-on-scroll'
import { WoodCard } from '@/components/wood-card'

const caseStudies = [
  {
    id: 'bloom-wellness',
    title: 'Bloom Wellness App',
    description: 'Redesigning a meditation app to help users build mindful habits through personalized journeys and gentle encouragement.',
    tags: ['UX Research', 'Mobile Design', 'Design System'],
    role: 'Lead Product Designer',
    timeline: '4 months',
    variant: 'light' as const,
  },
  {
    id: 'terra-marketplace',
    title: 'Terra Marketplace',
    description: 'Creating a sustainable e-commerce platform that connects conscious consumers with local artisans and eco-friendly products.',
    tags: ['E-commerce', 'Visual Design', 'Prototyping'],
    role: 'Senior UX Designer',
    timeline: '6 months',
    variant: 'oak' as const,
  },
  {
    id: 'flow-dashboard',
    title: 'Flow Analytics Dashboard',
    description: 'Simplifying complex data into actionable insights, helping teams make better decisions with beautiful data visualization.',
    tags: ['Dashboard Design', 'Data Viz', 'Enterprise'],
    role: 'Product Designer',
    timeline: '3 months',
    variant: 'birch' as const,
  },
]

export default function CaseStudiesPage() {
  return (
    <div className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto text-center">
          <FadeInOnScroll>
            <h1 className="text-4xl md:text-5xl font-serif font-light text-text-primary mb-6">
              Case Studies
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
              A deeper look into projects where thoughtful design 
              made a meaningful difference for users and businesses alike.
            </p>
          </FadeInOnScroll>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-8">
            {caseStudies.map((study, index) => (
              <FadeInOnScroll key={study.id} delay={index * 0.15}>
                <Link href={`/case-studies/${study.id}`} className="block group">
                  <WoodCard variant={study.variant} className="transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="grid md:grid-cols-3 gap-6">
                      {/* Project Preview Placeholder */}
                      <div className="aspect-video md:aspect-square bg-cream/10 rounded-lg flex items-center justify-center">
                        <span className="text-cream/50 text-sm">Project Preview</span>
                      </div>

                      {/* Project Info */}
                      <div className="md:col-span-2 flex flex-col justify-center">
                        <h2 className="text-2xl md:text-3xl font-semibold text-cream mb-3">
                          {study.title}
                        </h2>
                        <p className="text-cream/80 mb-4 leading-relaxed">
                          {study.description}
                        </p>
                        
                        <div className="flex flex-wrap gap-4 mb-4 text-sm text-cream/70">
                          <span>
                            <span className="font-medium">Role:</span> {study.role}
                          </span>
                          <span>
                            <span className="font-medium">Timeline:</span> {study.timeline}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {study.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-3 py-1 bg-cream/15 text-cream/90 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <span className="inline-flex items-center gap-1 text-sm text-cream font-medium group-hover:gap-2 transition-all">
                          Read Case Study
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </WoodCard>
                </Link>
              </FadeInOnScroll>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
