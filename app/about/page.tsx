"use client"

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FadeInOnScroll } from '@/components/fade-in-on-scroll'
import { WoodCard } from '@/components/wood-card'
import { FloralDivider, LeafAccent } from '@/components/floral-accents'

const skills = [
  { name: 'User Research', color: 'bg-sage' },
  { name: 'Wireframing', color: 'bg-pink' },
  { name: 'Prototyping', color: 'bg-lavender' },
  { name: 'Visual Design', color: 'bg-peach' },
  { name: 'Design Systems', color: 'bg-sage' },
  { name: 'Usability Testing', color: 'bg-pink' },
  { name: 'Information Architecture', color: 'bg-lavender' },
  { name: 'Interaction Design', color: 'bg-peach' },
]

const tools = [
  { name: 'Figma', color: 'bg-sage' },
  { name: 'Framer', color: 'bg-pink' },
  { name: 'Principle', color: 'bg-lavender' },
  { name: 'Adobe Creative Suite', color: 'bg-peach' },
  { name: 'Notion', color: 'bg-sage' },
  { name: 'Miro', color: 'bg-pink' },
  { name: 'HTML/CSS', color: 'bg-lavender' },
  { name: 'Webflow', color: 'bg-peach' },
]

const interests = [
  {
    title: 'Nature Photography',
    description: 'Capturing the quiet beauty of botanical gardens and forest trails. Finding design inspiration in organic patterns and natural color palettes.',
    emoji: '📸',
    variant: 'birch' as const,
  },
  {
    title: 'Ceramics',
    description: 'Spending Sunday mornings at the wheel, learning to embrace imperfection and find joy in handmade objects.',
    emoji: '🏺',
    variant: 'oak' as const,
  },
  {
    title: 'Urban Gardening',
    description: 'Tending to a small balcony garden of herbs and succulents. There&apos;s something meditative about watching things grow.',
    emoji: '🌱',
    variant: 'light' as const,
  },
]

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeInOnScroll>
              <div className="relative">
                <div className="aspect-[4/5] relative rounded-2xl overflow-hidden bg-sage/20">
                  {/* Placeholder for photo */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-sage/30 flex items-center justify-center">
                        <span className="text-6xl">👩‍💻</span>
                      </div>
                      <p className="text-text-secondary text-sm">Photo placeholder</p>
                    </div>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-pink/30 rounded-full blur-2xl -z-10" />
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-lavender/30 rounded-full blur-2xl -z-10" />
              </div>
            </FadeInOnScroll>

            <FadeInOnScroll delay={0.2}>
              <div>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-4xl md:text-5xl font-serif font-light text-text-primary mb-6"
                >
                  About Me
                </motion.h1>
                <div className="space-y-4 text-text-secondary leading-relaxed">
                  <p>
                    Hi there! I&apos;m Sarah, a product designer based in San Francisco with a passion for creating digital experiences that feel as natural and inviting as a walk through a spring garden.
                  </p>
                  <p>
                    With over 6 years of experience in UX and product design, I&apos;ve had the privilege of working with startups and established companies alike, helping them build products that users genuinely love.
                  </p>
                  <p>
                    I believe great design is invisible—it just works. My approach combines thorough research, strategic thinking, and a keen eye for detail to create solutions that are both beautiful and functional.
                  </p>
                  <p>
                    When I&apos;m not designing, you&apos;ll find me tending to my balcony garden, exploring local farmers markets, or getting lost in a good book at my favorite café.
                  </p>
                </div>
              </div>
            </FadeInOnScroll>
          </div>
        </div>
      </section>

      <FloralDivider className="py-8" />

      {/* Skills Section */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <FadeInOnScroll>
            <h2 className="text-3xl font-serif font-light text-text-primary mb-8 text-center">
              Skills & Tools
            </h2>
          </FadeInOnScroll>

          <div className="grid md:grid-cols-2 gap-12">
            <FadeInOnScroll delay={0.1}>
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                  <LeafAccent className="w-5 h-5" />
                  Design Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <motion.span
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                      className={`px-4 py-2 ${skill.color} text-text-primary rounded-full text-sm font-medium`}
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </div>
            </FadeInOnScroll>

            <FadeInOnScroll delay={0.2}>
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                  <LeafAccent className="w-5 h-5" />
                  Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  {tools.map((tool, index) => (
                    <motion.span
                      key={tool.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + index * 0.05 }}
                      className={`px-4 py-2 ${tool.color} text-text-primary rounded-full text-sm font-medium`}
                    >
                      {tool.name}
                    </motion.span>
                  ))}
                </div>
              </div>
            </FadeInOnScroll>
          </div>
        </div>
      </section>

      <FloralDivider className="py-8" />

      {/* Interests Section */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <FadeInOnScroll>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-light text-text-primary mb-4">
                Beyond Design
              </h2>
              <p className="text-text-secondary text-lg">
                What fills my time outside the screen
              </p>
            </div>
          </FadeInOnScroll>

          <div className="grid md:grid-cols-3 gap-6">
            {interests.map((interest, index) => (
              <FadeInOnScroll key={interest.title} delay={index * 0.15}>
                <WoodCard variant={interest.variant} className="h-full">
                  <div className="text-4xl mb-4">{interest.emoji}</div>
                  <h3 className="text-xl font-semibold text-cream mb-2">
                    {interest.title}
                  </h3>
                  <p className="text-cream/80 leading-relaxed">
                    {interest.description}
                  </p>
                </WoodCard>
              </FadeInOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Fun Fact */}
      <section className="px-6 py-16">
        <FadeInOnScroll>
          <div className="max-w-3xl mx-auto">
            <div className="bg-peach/30 rounded-2xl p-8 md:p-12 text-center border border-peach/20">
              <p className="text-2xl md:text-3xl font-serif font-light text-text-primary mb-4">
                &ldquo;I&apos;ve visited 12 botanical gardens across 6 countries—and I&apos;m always planning my next trip.&rdquo;
              </p>
              <p className="text-text-secondary">
                🌸 A fun fact about me
              </p>
            </div>
          </div>
        </FadeInOnScroll>
      </section>
    </div>
  )
}
