"use client"

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getCaseStudy, getAllCaseStudyIds } from '@/lib/case-studies'
import { FadeInOnScroll } from '@/components/fade-in-on-scroll'
import { WoodCard } from '@/components/wood-card'
import { FloralDivider, LeafAccent } from '@/components/floral-accents'
import { notFound } from 'next/navigation'

function ImagePlaceholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div className={`bg-sage/10 border-2 border-dashed border-sage/30 rounded-xl flex items-center justify-center ${className}`}>
      <div className="text-center p-8">
        <LeafAccent className="w-12 h-12 mx-auto mb-3 opacity-50" />
        <span className="text-text-secondary text-sm">{label}</span>
      </div>
    </div>
  )
}

function WoodFrame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`p-3 wood-card rounded-xl ${className}`}>
      <div className="bg-cream rounded-lg overflow-hidden">
        {children}
      </div>
    </div>
  )
}

export default function CaseStudyPage() {
  const params = useParams()
  const id = params.id as string
  const caseStudy = getCaseStudy(id)
  
  if (!caseStudy) {
    notFound()
  }

  const allIds = getAllCaseStudyIds()
  const currentIndex = allIds.indexOf(id)
  const prevId = currentIndex > 0 ? allIds[currentIndex - 1] : null
  const nextId = currentIndex < allIds.length - 1 ? allIds[currentIndex + 1] : null

  return (
    <div className="pt-24 pb-16">
      {/* Back Navigation */}
      <div className="px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <Link 
            href="/case-studies" 
            className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All Case Studies
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <FadeInOnScroll>
            <WoodCard variant="oak" className="p-8 md:p-12">
              <h1 className="text-3xl md:text-5xl font-serif font-light text-cream mb-4">
                {caseStudy.title}
              </h1>
              <p className="text-xl text-cream/80 mb-8">
                {caseStudy.subtitle}
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-cream/60 block mb-1">Role</span>
                  <span className="text-cream font-medium">{caseStudy.role}</span>
                </div>
                <div>
                  <span className="text-cream/60 block mb-1">Timeline</span>
                  <span className="text-cream font-medium">{caseStudy.timeline}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-cream/60 block mb-1">Tools</span>
                  <span className="text-cream font-medium">{caseStudy.tools.join(', ')}</span>
                </div>
              </div>
            </WoodCard>
          </FadeInOnScroll>
        </div>
      </section>

      {/* Hero Image */}
      <section className="px-6 py-8">
        <div className="max-w-5xl mx-auto">
          <FadeInOnScroll>
            <WoodFrame>
              <ImagePlaceholder label="Hero Image - Project Overview" className="aspect-video" />
            </WoodFrame>
          </FadeInOnScroll>
        </div>
      </section>

      {/* Overview Section */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <FadeInOnScroll>
            <h2 className="text-2xl md:text-3xl font-serif font-light text-text-primary mb-6 flex items-center gap-3">
              <LeafAccent className="w-6 h-6" />
              Overview
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed">
              {caseStudy.overview}
            </p>
          </FadeInOnScroll>
        </div>
      </section>

      <FloralDivider className="py-4" />

      {/* Problem Section */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <FadeInOnScroll>
            <h2 className="text-2xl md:text-3xl font-serif font-light text-text-primary mb-6 flex items-center gap-3">
              <LeafAccent className="w-6 h-6" />
              The Problem
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed">
              {caseStudy.problem}
            </p>
          </FadeInOnScroll>
        </div>
      </section>

      {/* Problem Image */}
      <section className="px-6 py-4">
        <div className="max-w-5xl mx-auto">
          <FadeInOnScroll>
            <WoodFrame>
              <ImagePlaceholder label="Problem Visualization - Before State" className="aspect-[16/9]" />
            </WoodFrame>
          </FadeInOnScroll>
        </div>
      </section>

      <FloralDivider className="py-4 mt-8" />

      {/* Research Section */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <FadeInOnScroll>
            <h2 className="text-2xl md:text-3xl font-serif font-light text-text-primary mb-6 flex items-center gap-3">
              <LeafAccent className="w-6 h-6" />
              Research
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed mb-8">
              {caseStudy.research.intro}
            </p>
          </FadeInOnScroll>

          <FadeInOnScroll delay={0.1}>
            <div className="bg-sage/10 rounded-xl p-6 md:p-8">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Key Findings</h3>
              <ul className="space-y-3">
                {caseStudy.research.findings.map((finding, index) => (
                  <li key={index} className="flex items-start gap-3 text-text-secondary">
                    <span className="flex-shrink-0 w-6 h-6 bg-sage rounded-full flex items-center justify-center text-xs font-medium text-text-primary">
                      {index + 1}
                    </span>
                    {finding}
                  </li>
                ))}
              </ul>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      {/* Research Images */}
      <section className="px-6 py-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <FadeInOnScroll delay={0.1}>
              <WoodFrame>
                <ImagePlaceholder label="Research - User Interview Notes" className="aspect-[4/3]" />
              </WoodFrame>
            </FadeInOnScroll>
            <FadeInOnScroll delay={0.2}>
              <WoodFrame>
                <ImagePlaceholder label="Research - Affinity Mapping" className="aspect-[4/3]" />
              </WoodFrame>
            </FadeInOnScroll>
          </div>
        </div>
      </section>

      <FloralDivider className="py-4 mt-8" />

      {/* Design Process Section */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <FadeInOnScroll>
            <h2 className="text-2xl md:text-3xl font-serif font-light text-text-primary mb-6 flex items-center gap-3">
              <LeafAccent className="w-6 h-6" />
              Design Process
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed mb-8">
              {caseStudy.process.intro}
            </p>
          </FadeInOnScroll>

          <div className="space-y-4">
            {caseStudy.process.steps.map((step, index) => (
              <FadeInOnScroll key={index} delay={index * 0.1}>
                <div className="flex items-start gap-4 p-4 bg-pink/10 rounded-xl">
                  <span className="flex-shrink-0 w-8 h-8 bg-pink rounded-full flex items-center justify-center text-sm font-semibold text-text-primary">
                    {index + 1}
                  </span>
                  <p className="text-text-secondary pt-1">{step}</p>
                </div>
              </FadeInOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Process Images */}
      <section className="px-6 py-4">
        <div className="max-w-5xl mx-auto">
          <FadeInOnScroll>
            <WoodFrame>
              <ImagePlaceholder label="Design Process - Wireframes & Iterations" className="aspect-[16/9]" />
            </WoodFrame>
          </FadeInOnScroll>
        </div>
      </section>

      {/* Pull Quote */}
      <section className="px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <FadeInOnScroll>
            <WoodCard variant="walnut" className="p-8 md:p-12 text-center">
              <p className="text-xl md:text-2xl font-serif font-light text-cream leading-relaxed mb-4">
                &ldquo;{caseStudy.pullQuote}&rdquo;
              </p>
              <span className="text-cream/60 text-sm">— User feedback after launch</span>
            </WoodCard>
          </FadeInOnScroll>
        </div>
      </section>

      <FloralDivider className="py-4" />

      {/* Solution Section */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <FadeInOnScroll>
            <h2 className="text-2xl md:text-3xl font-serif font-light text-text-primary mb-6 flex items-center gap-3">
              <LeafAccent className="w-6 h-6" />
              The Solution
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed">
              {caseStudy.solution}
            </p>
          </FadeInOnScroll>
        </div>
      </section>

      {/* Solution Images */}
      <section className="px-6 py-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <FadeInOnScroll delay={0.1}>
              <WoodFrame>
                <ImagePlaceholder label="Final Design - Screen 1" className="aspect-[3/4]" />
              </WoodFrame>
            </FadeInOnScroll>
            <FadeInOnScroll delay={0.2}>
              <WoodFrame>
                <ImagePlaceholder label="Final Design - Screen 2" className="aspect-[3/4]" />
              </WoodFrame>
            </FadeInOnScroll>
            <FadeInOnScroll delay={0.3}>
              <WoodFrame>
                <ImagePlaceholder label="Final Design - Screen 3" className="aspect-[3/4]" />
              </WoodFrame>
            </FadeInOnScroll>
          </div>
        </div>
      </section>

      <FloralDivider className="py-4 mt-8" />

      {/* Outcome Section */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <FadeInOnScroll>
            <h2 className="text-2xl md:text-3xl font-serif font-light text-text-primary mb-6 flex items-center gap-3">
              <LeafAccent className="w-6 h-6" />
              The Outcome
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed mb-8">
              {caseStudy.outcome.intro}
            </p>
          </FadeInOnScroll>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {caseStudy.outcome.metrics.map((metric, index) => (
              <FadeInOnScroll key={index} delay={index * 0.1}>
                <div className="bg-lavender/20 rounded-xl p-6 text-center">
                  <span className="text-3xl md:text-4xl font-bold text-text-primary block mb-2">
                    {metric.value}
                  </span>
                  <span className="text-sm text-text-secondary">
                    {metric.label}
                  </span>
                </div>
              </FadeInOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center">
            {prevId ? (
              <Link 
                href={`/case-studies/${prevId}`}
                className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous Project
              </Link>
            ) : (
              <div />
            )}
            {nextId && (
              <Link 
                href={`/case-studies/${nextId}`}
                className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
              >
                Next Project
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
