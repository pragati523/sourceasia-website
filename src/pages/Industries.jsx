import { motion } from 'framer-motion'
import { Section, Container, Heading, Text, Button, Card, Badge } from '../components/BaseComponents'
import { HeroSection, CTASection } from '../components/PageSections'
import { INDUSTRIES } from '../data/contentData'
import { VIDEO_SEGMENTS } from '../data/videoConfig'
import { containerVariant, itemVariant } from '../animations/framerVariants'
import { useInView } from '../hooks/index'

export default function Industries() {
  const [industriesRef, industriesInView] = useInView({ once: true })

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Industries We Serve"
        description="Tailored supply chain solutions for manufacturers, automotive suppliers, pharmaceutical companies, and electronics producers worldwide."
        videoSegment={VIDEO_SEGMENTS.services}
      />

      {/* Industries Grid */}
      <Section ref={industriesRef} variant="default">
        <Container>
          <motion.div
            className="space-y-12"
            initial="hidden"
            animate={industriesInView ? 'visible' : 'hidden'}
            variants={containerVariant}
          >
            {INDUSTRIES.map((industry, idx) => (
              <motion.div key={industry.id} variants={itemVariant} className="group">
                <Card className="overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    {/* Industry Info */}
                    <div>
                      <div className="text-5xl mb-4">{industry.icon === 'FaWrench' ? '🏭' : industry.icon === 'FaCar' ? '🚗' : industry.icon === 'FaHeartPulse' ? '💊' : '🔌'}</div>
                      <Heading level={3} className="mb-3">
                        {industry.name}
                      </Heading>
                      <Text className="text-dark-300 mb-8">
                        {industry.description}
                      </Text>

                      {/* Challenges */}
                      <div className="mb-8">
                        <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                          <span className="text-red-400">⚠️</span> Key Challenges
                        </h4>
                        <ul className="space-y-2">
                          {industry.challenges.map((challenge, i) => (
                            <li key={i} className="text-dark-300 text-sm flex gap-2">
                              <span className="text-dark-500 flex-shrink-0">•</span>
                              <span>{challenge}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Solutions */}
                      <div>
                        <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                          <span className="text-green-400">✓</span> Our Solutions
                        </h4>
                        <ul className="space-y-2">
                          {industry.solutions.map((solution, i) => (
                            <li key={i} className="text-dark-300 text-sm flex gap-2">
                              <span className="text-primary-400 flex-shrink-0">→</span>
                              <span>{solution}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Stats Card */}
                    <motion.div
                      className="bg-gradient-to-br from-primary-500/10 to-secondary-600/10 rounded-2xl p-8 border border-primary-500/20 group-hover:border-primary-500/50 transition-colors"
                      whileHover={{ scale: 1.02, y: -5 }}
                    >
                      <div className="space-y-6">
                        <div>
                          <p className="text-4xl font-bold text-primary-400 mb-2">ROI</p>
                          <p className="text-dark-400">Typical return on investment within 18 months</p>
                        </div>
                        <div className="border-t border-primary-500/20 pt-6">
                          <p className="text-2xl font-bold text-green-400 mb-2">40%</p>
                          <p className="text-dark-400">Average stockout reduction</p>
                        </div>
                        <div className="border-t border-primary-500/20 pt-6">
                          <p className="text-2xl font-bold text-blue-400 mb-2">50%+</p>
                          <p className="text-dark-400">Efficiency improvement</p>
                        </div>
                        <Button size="sm" className="w-full">
                          Learn More
                        </Button>
                      </div>
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* Industry Success Metrics */}
      <Section variant="gradient">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-12"
          >
            <Heading level={2} className="mb-4">
              Proven Impact Across Industries
            </Heading>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {[
              { metric: '150+', label: 'Enterprise Partners' },
              { metric: '$500M+', label: 'Client Savings' },
              { metric: '99.8%', label: 'System Uptime' },
              { metric: '40%', label: 'Avg. Cost Reduction' },
            ].map((item, idx) => (
              <motion.div key={idx} variants={itemVariant}>
                <Card className="text-center">
                  <p className="text-4xl font-bold text-primary-400 mb-2">{item.metric}</p>
                  <p className="text-dark-400">{item.label}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Transform Your Industry's Supply Chain"
        description="Whether you're in manufacturing, automotive, pharma, or electronics, SourceAsia has industry-specific solutions ready for you."
        buttonText="Schedule Industry Consultation"
        videoSegment={VIDEO_SEGMENTS.cta}
      />
    </>
  )
}
