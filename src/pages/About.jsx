import { motion } from 'framer-motion'
import { Section, Container, Heading, Text, Button, Card, Badge } from '../components/BaseComponents'
import { HeroSection, CTASection } from '../components/PageSections'
import { TEAM, PROCESS_STEPS } from '../data/contentData'
import { VIDEO_SEGMENTS } from '../data/videoConfig'
import { containerVariant, itemVariant } from '../animations/framerVariants'
import { CloudinaryVideo } from '../components/VideoComponents'
import { useInView } from '../hooks/index'

export default function About() {
  const [valuesRef, valuesInView] = useInView({ once: true })
  const [teamRef, teamInView] = useInView({ once: true })
  const [timelineRef, timelineInView] = useInView({ once: true })

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="About SourceAsia"
        description="Pioneering supply chain automation and enterprise ERP solutions for over a decade, helping businesses achieve operational excellence through intelligent technology."
        videoSegment={VIDEO_SEGMENTS.about}
      />

      {/* Story Section */}
      <Section variant="default">
        <Container>
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <div>
              <Badge variant="primary" size="lg" className="mb-4">
                OUR STORY
              </Badge>
              <Heading level={2} className="mb-6">
                Transforming Global Supply Chains
              </Heading>
              <div className="space-y-4">
                <Text className="text-dark-300">
                  SourceAsia was founded with a singular vision: to eliminate the inefficiencies that plague supply chains worldwide. We recognized that businesses were losing millions to stockouts, inventory mismanagement, and lack of visibility.
                </Text>
                <Text className="text-dark-300">
                  Today, we power operations for 150+ enterprise partners across manufacturing, automotive, pharmaceuticals, and electronics. Our AI-driven solutions have delivered over $500M in combined cost savings for our clients.
                </Text>
                <Text className="text-dark-300">
                  We're not just building software—we're building partnerships. Every implementation is a journey toward operational excellence, and we're committed to being there at every step.
                </Text>
              </div>
            </div>

            <motion.div
              className="rounded-3xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <CloudinaryVideo segment={VIDEO_SEGMENTS.services} className="h-full" />
            </motion.div>
          </motion.div>
        </Container>
      </Section>

      {/* Mission & Vision Section */}
      <Section ref={valuesRef} variant="gradient">
        <Container>
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <Heading level={2} className="mb-4">
              Our Foundation
            </Heading>
            <Text size="lg" className="text-dark-300 max-w-2xl mx-auto">
              Built on principles of innovation, reliability, and customer success
            </Text>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariant}
            initial="hidden"
            animate={valuesInView ? 'visible' : 'hidden'}
          >
            {[
              {
                title: 'Mission',
                description: 'Empower businesses globally with intelligent supply chain automation that drives growth, reduces costs, and creates competitive advantage.',
                icon: '🎯',
              },
              {
                title: 'Vision',
                description: 'To be the leading supply chain intelligence platform, trusted by enterprises worldwide for operational excellence and digital transformation.',
                icon: '🔭',
              },
              {
                title: 'Values',
                description: 'Innovation, integrity, customer-centricity, and continuous improvement guide everything we do and every decision we make.',
                icon: '⭐',
              },
            ].map((item, idx) => (
              <motion.div key={idx} variants={itemVariant}>
                <Card className="h-full text-center">
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                  <Text variant="muted">{item.description}</Text>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* Team Section */}
      <Section ref={teamRef} variant="default">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge variant="primary" size="lg" className="mb-4">
              LEADERSHIP
            </Badge>
            <Heading level={2} className="mb-4">
              Meet Our Leaders
            </Heading>
            <Text size="lg" className="text-dark-300 max-w-2xl mx-auto">
              A team of industry veterans with decades of combined experience in supply chain and enterprise software.
            </Text>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariant}
            initial="hidden"
            animate={teamInView ? 'visible' : 'hidden'}
          >
            {TEAM.map((member, idx) => (
              <motion.div key={idx} variants={itemVariant}>
                <Card className="text-center group overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-48 object-cover mb-4 group-hover:scale-110 transition-transform duration-300"
                  />
                  <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                  <p className="text-primary-400 font-semibold mb-3">{member.role}</p>
                  <Text variant="muted" size="sm">{member.bio}</Text>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* Timeline Section */}
      <Section ref={timelineRef} variant="dark">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Heading level={2} className="mb-4">
              Our Journey
            </Heading>
            <Text size="lg" className="text-dark-300 max-w-2xl mx-auto">
              Key milestones that shaped SourceAsia
            </Text>
          </motion.div>

          <motion.div
            className="space-y-8"
            variants={containerVariant}
            initial="hidden"
            animate={timelineInView ? 'visible' : 'hidden'}
          >
            {[
              { year: '2010', title: 'Founded', description: 'SourceAsia launched with a vision to revolutionize supply chain management.' },
              { year: '2014', title: '50+ Partners', description: 'Reached milestone of 50 enterprise partners across Asia.' },
              { year: '2018', title: 'BINTRIX Launch', description: 'Introduced comprehensive ERP platform for enterprise operations.' },
              { year: '2021', title: '100+ Partners', description: 'Expanded to 100+ global partners, $200M in client savings.' },
              { year: '2023', title: 'AI Evolution', description: 'Integrated advanced AI and ML for predictive supply chain analytics.' },
              { year: '2024', title: '150+ Partners', description: 'Achieved 150+ enterprise partners, $500M in combined savings.' },
            ].map((item, idx) => (
              <motion.div key={idx} variants={itemVariant} className="flex gap-8 items-start">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-primary-500/20 border-2 border-primary-500 rounded-full flex items-center justify-center font-bold text-primary-400 flex-shrink-0">
                    {item.year}
                  </div>
                  {idx < 5 && <div className="w-0.5 h-16 bg-primary-500/30 mt-4" />}
                </div>
                <Card className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <Text variant="muted">{item.description}</Text>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Ready to Join the SourceAsia Family?"
        description="Transform your supply chain with our proven solutions and dedicated support team."
        buttonText="Schedule a Consultation"
        videoSegment={VIDEO_SEGMENTS.cta}
      />
    </>
  )
}
