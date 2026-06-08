export interface CaseStudy {
  id: string
  title: string
  subtitle: string
  role: string
  timeline: string
  tools: string[]
  overview: string
  problem: string
  research: {
    intro: string
    findings: string[]
  }
  process: {
    intro: string
    steps: string[]
  }
  solution: string
  outcome: {
    intro: string
    metrics: { label: string; value: string }[]
  }
  pullQuote: string
}

export const caseStudies: Record<string, CaseStudy> = {
  'bloom-wellness': {
    id: 'bloom-wellness',
    title: 'Bloom Wellness App',
    subtitle: 'Redesigning a meditation app to help users build mindful habits',
    role: 'Lead Product Designer',
    timeline: '4 months',
    tools: ['Figma', 'Principle', 'Maze', 'Notion'],
    overview: 'Bloom Wellness approached us with a challenge: their meditation app had strong initial downloads but struggled with user retention. Users would try the app once or twice, then never return. Our mission was to reimagine the experience to create lasting habits, not just fleeting interactions.',
    problem: 'The existing app felt clinical and overwhelming. Users were presented with hundreds of meditations but no clear path forward. There was no personalization, no sense of progress, and no emotional connection. The app was treating meditation as content consumption rather than a transformative practice.',
    research: {
      intro: 'We conducted in-depth interviews with 24 users across different meditation experience levels, from complete beginners to daily practitioners.',
      findings: [
        'Beginners felt lost without guidance on where to start',
        'Users wanted to feel a sense of progress and growth over time',
        'Many users preferred shorter sessions that fit into busy schedules',
        'The most engaged users had established a consistent routine',
        'Community and accountability were important motivators',
      ]
    },
    process: {
      intro: 'Our design process focused on creating a personalized, growth-oriented experience that would meet users where they are.',
      steps: [
        'Created user personas and journey maps based on research insights',
        'Designed an onboarding flow that understands user goals and preferences',
        'Developed a "bloom path" system that suggests the right content at the right time',
        'Built in gentle reminders and streak tracking to encourage consistency',
        'Added a garden metaphor where users "grow" their practice over time',
      ]
    },
    solution: 'The redesigned Bloom app centers around personalization and progress. New users complete a thoughtful onboarding that assesses their experience level, available time, and goals. The home screen now features a personal "garden" that grows and changes based on their practice. Streaks and milestones are celebrated with delightful animations. Content is served through curated "bloom paths" rather than overwhelming libraries.',
    outcome: {
      intro: 'The redesign launched to overwhelmingly positive feedback, with measurable improvements across all key metrics.',
      metrics: [
        { label: 'Day 7 Retention', value: '+47%' },
        { label: 'Average Sessions/Week', value: '4.2 → 6.8' },
        { label: 'App Store Rating', value: '4.2 → 4.8' },
        { label: 'User Satisfaction', value: '89%' },
      ]
    },
    pullQuote: 'The new Bloom app doesn\'t just help me meditate—it makes me want to meditate. For the first time, I actually look forward to opening the app each morning.',
  },
  'terra-marketplace': {
    id: 'terra-marketplace',
    title: 'Terra Marketplace',
    subtitle: 'Creating a sustainable e-commerce platform for local artisans',
    role: 'Senior UX Designer',
    timeline: '6 months',
    tools: ['Figma', 'Framer', 'Hotjar', 'Shopify'],
    overview: 'Terra is a marketplace connecting conscious consumers with local artisans who create sustainable, handmade products. The challenge was to design an e-commerce experience that highlighted the story and craftsmanship behind each product while still making shopping easy and enjoyable.',
    problem: 'Existing sustainable marketplaces often felt austere and preachy, or buried important sustainability information. Consumers wanted to make better choices but didn\'t want shopping to feel like homework. We needed to make sustainability feel accessible, beautiful, and even delightful.',
    research: {
      intro: 'We surveyed 150+ potential users and conducted shop-alongs with 12 conscious consumers to understand their shopping behaviors and pain points.',
      findings: [
        'Users wanted transparency but didn\'t want to read lengthy certifications',
        'Story and provenance mattered more than certifications alone',
        'Many users discovered sustainable products through word-of-mouth',
        'Price sensitivity was lower when users understood the value',
        'Visual discovery was key—users wanted to browse and be inspired',
      ]
    },
    process: {
      intro: 'We approached this project with the belief that sustainability should be woven into the experience, not added on top.',
      steps: [
        'Designed a visual sustainability scoring system that\'s easy to scan',
        'Created rich artisan profiles with photos and videos of their process',
        'Built "story cards" that highlight the journey from raw materials to finished product',
        'Developed collections curated around themes rather than just categories',
        'Implemented social sharing that celebrates mindful purchases',
      ]
    },
    solution: 'Terra Marketplace feels more like a curated gallery than a typical e-commerce site. Each product page tells a story—who made it, where the materials come from, and what impact the purchase has. Our sustainability score uses simple visual language (leaves, not percentages) to communicate impact at a glance. The artisan profiles bring makers to life, fostering connection between buyer and creator.',
    outcome: {
      intro: 'Terra launched successfully and quickly became a beloved destination for conscious consumers.',
      metrics: [
        { label: 'Conversion Rate', value: '3.8%' },
        { label: 'Avg. Order Value', value: '$127' },
        { label: 'Return Rate', value: '-62%' },
        { label: 'Artisan Signups', value: '400+' },
      ]
    },
    pullQuote: 'Terra changed how I shop. Now I don\'t just see products—I see the people and stories behind them. It\'s made shopping feel meaningful again.',
  },
  'flow-dashboard': {
    id: 'flow-dashboard',
    title: 'Flow Analytics Dashboard',
    subtitle: 'Simplifying complex data into actionable insights for teams',
    role: 'Product Designer',
    timeline: '3 months',
    tools: ['Figma', 'D3.js', 'Storybook', 'Linear'],
    overview: 'Flow is a B2B analytics platform used by product teams to understand user behavior. The existing dashboard was powerful but overwhelming—packed with data but lacking clarity. Our goal was to transform complex analytics into clear, actionable insights that any team member could understand.',
    problem: 'The original dashboard was designed by and for data analysts. Product managers, designers, and engineers found it intimidating. Users would export data to spreadsheets just to make sense of it. The wealth of available data was actually preventing teams from gaining insights.',
    research: {
      intro: 'We conducted contextual inquiries with 8 product teams across different industries, observing how they used analytics in their daily work.',
      findings: [
        'Teams needed quick answers, not deep data exploration',
        'Different roles needed different views of the same data',
        'Most users only regularly used 20% of available features',
        'Visual hierarchy was key—users needed to spot anomalies fast',
        'Collaboration features were frequently requested',
      ]
    },
    process: {
      intro: 'We redesigned Flow with a "progressive disclosure" philosophy—simple by default, powerful when needed.',
      steps: [
        'Created role-based dashboard presets for PMs, designers, and engineers',
        'Designed a new visual language that emphasizes trends and changes',
        'Built "insight cards" that surface anomalies and opportunities automatically',
        'Added annotation and sharing features for team collaboration',
        'Developed a customization layer for power users who need more control',
      ]
    },
    solution: 'The new Flow dashboard opens with a clean "morning brief"—a handful of insight cards highlighting what\'s changed since yesterday and what needs attention. Users can dig deeper with a click, but most don\'t need to. Role-based views mean that PMs see feature adoption while engineers see performance metrics. The new visual design uses color sparingly but effectively, making anomalies impossible to miss.',
    outcome: {
      intro: 'The redesigned Flow dashboard received enthusiastic adoption from existing customers and helped close several enterprise deals.',
      metrics: [
        { label: 'Time to Insight', value: '-68%' },
        { label: 'Daily Active Users', value: '+124%' },
        { label: 'Support Tickets', value: '-45%' },
        { label: 'NPS Score', value: '42 → 71' },
      ]
    },
    pullQuote: 'Flow used to be something I dreaded opening. Now it\'s the first thing I check each morning. It actually helps me do my job better.',
  }
}

export function getCaseStudy(id: string): CaseStudy | undefined {
  return caseStudies[id]
}

export function getAllCaseStudyIds(): string[] {
  return Object.keys(caseStudies)
}
