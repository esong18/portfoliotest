"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Sparkles, Users, Lightbulb, Heart } from 'lucide-react'
import { FadeInOnScroll } from '@/components/fade-in-on-scroll'
import { WoodCard } from '@/components/wood-card'
import { FloralDivider } from '@/components/floral-accents'

const philosophyPillars = [
  {
    icon: Users,
    title: 'User-Centered',
    description: 'Every design decision starts with understanding real people. I conduct research, empathy mapping, and testing to ensure solutions truly serve user needs.',
    variant: 'light' as const,
  },
  {
    icon: Sparkles,
    title: 'Thoughtful Details',
    description: 'The magic lives in the details. From micro-interactions to typography choices, I obsess over the small things that create delightful experiences.',
    variant: 'oak' as const,
  },
  {
    icon: Lightbulb,
    title: 'Strategic Thinking',
    description: 'Beautiful design must also be effective. I balance creative exploration with business goals and technical constraints to deliver real impact.',
    variant: 'birch' as const,
  },
  {
    icon: Heart,
    title: 'Inclusive by Default',
    description: 'Great design works for everyone. Accessibility and inclusivity are not afterthoughts—they&apos;re woven into my process from day one.',
    variant: 'light' as const,
  },
]

const caseStudies = [
  {
    id: 'bloom-wellness',
    title: 'Bloom Wellness App',
    description: 'Redesigning a meditation app to help users build mindful habits',
    tags: ['UX Research', 'Mobile Design', 'Design System'],
    variant: 'light' as const,
  },
  {
    id: 'terra-marketplace',
    title: 'Terra Marketplace',
    description: 'Creating a sustainable e-commerce platform for local artisans',
    tags: ['E-commerce', 'Visual Design', 'Prototyping'],
    variant: 'oak' as const,
  },
  {
    id: 'flow-dashboard',
    title: 'Flow Analytics Dashboard',
    description: 'Simplifying complex data into actionable insights for teams',
    tags: ['Dashboard Design', 'Data Viz', 'Enterprise'],
    variant: 'birch' as const,
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        {/* Parallax Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ duration: 1 }}
            className="absolute top-20 left-10 w-64 h-64 rounded-full bg-sage blur-3xl"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute bottom-40 right-10 w-80 h-80 rounded-full bg-pink blur-3xl"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full bg-lavender blur-3xl"
          />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <h1 className="text-5xl md:text-7xl font-serif font-light text-text-primary mb-6 text-balance">
              Hi, I&apos;m{' '}
              <span className="text-wood-dark">Sarah</span>
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
            className="text-xl md:text-2xl text-text-secondary font-light leading-relaxed mb-10 text-pretty"
          >
            Product Designer crafting thoughtful digital experiences
            <br className="hidden md:block" />
            that bloom with purpose and delight.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 px-8 py-4 bg-sage text-text-primary rounded-full font-medium hover:bg-sage/80 transition-all duration-300 hover:gap-3 group"
            >
              View My Work
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-text-secondary/30 rounded-full flex justify-center pt-2"
          >
            <motion.div className="w-1.5 h-1.5 bg-text-secondary/50 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Design Philosophy Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeInOnScroll>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-light text-text-primary mb-4">
                Design Philosophy
              </h2>
              <p className="text-text-secondary text-lg max-w-2xl mx-auto">
                The principles that guide every project I take on
              </p>
            </div>
          </FadeInOnScroll>

          <div className="grid md:grid-cols-2 gap-6">
            {philosophyPillars.map((pillar, index) => (
              <FadeInOnScroll key={pillar.title} delay={index * 0.1}>
                <WoodCard variant={pillar.variant} className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-cream/20 rounded-lg">
                      <pillar.icon className="w-6 h-6 text-cream" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-cream mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-cream/80 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </WoodCard>
              </FadeInOnScroll>
            ))}
          </div>
        </div>
      </section>

      <FloralDivider className="py-8" />

      {/* Case Studies Preview Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeInOnScroll>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-light text-text-primary mb-4">
                Selected Work
              </h2>
              <p className="text-text-secondary text-lg max-w-2xl mx-auto">
                A collection of projects where thoughtful design made a difference
              </p>
            </div>
          </FadeInOnScroll>

          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => (
              <FadeInOnScroll key={study.id} delay={index * 0.15}>
                <Link href={`/case-studies/${study.id}`} className="block group">
                  <WoodCard variant={study.variant} className="h-full transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="flex flex-col h-full">
                      <h3 className="text-xl font-semibold text-cream mb-2">
                        {study.title}
                      </h3>
                      <p className="text-cream/80 mb-4 leading-relaxed flex-grow">
                        {study.description}
                      </p>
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
                        View Case Study
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </WoodCard>
                </Link>
              </FadeInOnScroll>
            ))}
          </div>

          <FadeInOnScroll delay={0.4}>
            <div className="text-center mt-12">
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors duration-300"
              >
                View all projects
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      {/* Resume Section */}
      <section className="py-24 px-6">
        <FadeInOnScroll>
          <div className="max-w-4xl mx-auto">
            <div className="bg-lavender/30 rounded-2xl p-12 text-center border border-lavender/20">
              <h2 className="text-2xl md:text-3xl font-serif font-light text-text-primary mb-4">
                Want to learn more?
              </h2>
              <p className="text-text-secondary mb-8 max-w-lg mx-auto">
                Download my resume to see my full experience, education, and the skills I bring to every project.
              </p>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 px-8 py-4 bg-text-primary text-cream rounded-full font-medium hover:bg-text-primary/90 transition-colors duration-300"
              >
                View Resume
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </FadeInOnScroll>
      </section>
    </>
  )
}
