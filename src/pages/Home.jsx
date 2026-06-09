import { motion } from 'framer-motion'
import { HeroSection, StatsSection, FeaturesSection, TestimonialsSection, CTASection } from '../components/PageSections'
import { Section, Container, Heading, Text, Button, Card, Badge } from '../components/BaseComponents'
import { STATS, WHY_SOURCEASIA_FEATURES, TESTIMONIALS, SERVICES } from '../data/contentData'
import { VIDEO_SEGMENTS } from '../data/videoConfig'
import { containerVariant, itemVariant } from '../animations/framerVariants'
import { useInView } from '../hooks/index'
import { CloudinaryVideo } from '../components/VideoComponents'
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa'

export default function Home() {
  const [servicesRef, servicesInView] = useInView({ once: true, threshold: 0.1 })
  const [processRef, processInView] = useInView({ once: true, threshold: 0.1 })

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Automate Your Supply Chain"
        description="AI-powered inventory management with unified metrics, predictive restocking, and complete visibility across all your operations."
        videoSegment={VIDEO_SEGMENTS.hero}
        cta1Text="Get Started"
        cta2Text="Watch Demo"
      />

      {/* Stats Section */}
      <StatsSection stats={STATS} />

      {/* Services Preview Section */}
      <Section ref={servicesRef} variant="default" className="py-16 md:py-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={servicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge variant="primary" size="lg" className="mb-4">
              OUR SOLUTIONS
            </Badge>
            <Heading level={2} className="mb-4">
              Comprehensive Supply Chain Solutions
            </Heading>
            <Text size="lg" className="text-dark-300 max-w-2xl mx-auto">
              From AI-powered inventory management to enterprise ERP systems, we provide everything your business needs to optimize operations.
            </Text>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={containerVariant}
            initial="hidden"
            animate={servicesInView ? 'visible' : 'hidden'}
          >
            {SERVICES.slice(0, 2).map((service, idx) => (
              <motion.div key={idx} variants={itemVariant}>
                <Card className="h-full overflow-hidden group">
                  <div className="h-48 bg-gradient-to-br from-primary-500/20 to-secondary-600/20 mb-6 flex items-center justify-center rounded-xl group-hover:from-primary-500/30 group-hover:to-secondary-600/30 transition-all">
                    <div className="text-5xl opacity-50 group-hover:scale-110 transition-transform">
                      {service.icon === 'FaBoxes' && '📦'}
                      {service.icon === 'FaNetworkWired' && '🌐'}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-primary-400 text-sm font-semibold mb-3">{service.subtitle}</p>
                  <Text variant="muted" className="mb-6">
                    {service.description}
                  </Text>
                  <Button variant="outline" size="sm" className="group">
                    {service.cta}
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            animate={servicesInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            <Button variant="ghost" size="lg">
              Explore All Solutions
              <FaArrowRight />
            </Button>
          </motion.div>
        </Container>
      </Section>

      {/* Why Choose SourceAsia Section */}
      <FeaturesSection
        title="Why Choose SourceAsia"
        features={WHY_SOURCEASIA_FEATURES.map((feature) => ({
          ...feature,
          icon: '⭐',
        }))}
      />

      {/* Process Timeline Section */}
      <Section ref={processRef} variant="gradient" className="py-16 md:py-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={processInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge variant="secondary" size="lg" className="mb-4">
              OUR APPROACH
            </Badge>
            <Heading level={2} className="mb-4">
              Proven Implementation Process
            </Heading>
            <Text size="lg" className="text-dark-300 max-w-2xl mx-auto">
              From discovery to ongoing support, we guide you through every step of your digital transformation journey.
            </Text>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4"
            variants={containerVariant}
            initial="hidden"
            animate={processInView ? 'visible' : 'hidden'}
          >
            {['Discovery', 'Strategy', 'Development', 'Testing', 'Deployment', 'Support'].map((step, idx) => (
              <motion.div key={idx} variants={itemVariant} className="relative">
                <Card className="text-center py-6">
                  <div className="w-12 h-12 bg-primary-500/20 border border-primary-500/50 rounded-full flex items-center justify-center text-primary-400 font-bold mx-auto mb-3">
                    {idx + 1}
                  </div>
                  <p className="text-white font-semibold text-sm">{step}</p>
                </Card>
                {idx < 5 && (
                  <div className="hidden lg:block absolute top-8 right-0 translate-x-4 text-primary-500 text-2xl">
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* Industries Section */}
      <Section variant="default">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-16"
          >
            <Badge variant="primary" size="lg" className="mb-4">
              INDUSTRIES
            </Badge>
            <Heading level={2} className="mb-4">
              Trusted Across Industries
            </Heading>
            <Text size="lg" className="text-dark-300 max-w-2xl mx-auto">
              SourceAsia powers supply chain excellence in manufacturing, automotive, pharma, and electronics sectors.
            </Text>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {['Manufacturing', 'Automotive', 'Pharma & Healthcare', 'Electronics'].map((industry, idx) => (
              <motion.div key={idx} variants={itemVariant}>
                <Card className="h-full cursor-pointer group relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-600 opacity-0 group-hover:opacity-10 transition-opacity" />
                  <div className="relative z-10">
                    <div className="text-4xl mb-4">
                      {idx === 0 && '🏭'}
                      {idx === 1 && '🚗'}
                      {idx === 2 && '💊'}
                      {idx === 3 && '🔌'}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{industry}</h3>
                    <Text variant="muted" size="sm">
                      Optimized solutions for your specific industry needs and challenges.
                    </Text>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* Testimonials Section */}
      <TestimonialsSection testimonials={TESTIMONIALS} />

      {/* CTA Section */}
      <CTASection
        title="Ready to Transform Your Supply Chain?"
        description="Join 150+ enterprise partners who trust SourceAsia to automate and optimize their operations."
        buttonText="Schedule Demo"
        videoSegment={VIDEO_SEGMENTS.cta}
      />
    </>
  )
}
