import { motion } from 'framer-motion'
import { Section, Container, Heading, Text, Button, Card, Badge } from '../components/BaseComponents'
import { HeroSection, FeaturesSection, CTASection } from '../components/PageSections'
import { SERVICES } from '../data/contentData'
import { VIDEO_SEGMENTS } from '../data/videoConfig'
import { containerVariant, itemVariant } from '../animations/framerVariants'
import { CloudinaryVideo } from '../components/VideoComponents'
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa'
import { useInView } from '../hooks/index'

export default function Services() {
  const [servicesRef, servicesInView] = useInView({ once: true })

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Our Services"
        description="Comprehensive solutions designed to optimize every aspect of your supply chain, from inventory management to enterprise operations."
        videoSegment={VIDEO_SEGMENTS.services}
      />

      {/* Services Grid */}
      <Section ref={servicesRef} variant="default">
        <Container>
          <motion.div
            className="space-y-16"
            initial="hidden"
            animate={servicesInView ? 'visible' : 'hidden'}
            variants={containerVariant}
          >
            {SERVICES.map((service, idx) => (
              <motion.div key={service.id} variants={itemVariant}>
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Content */}
                  <div className={idx % 2 === 1 ? 'lg:order-2' : ''}>
                    <Badge variant={idx % 2 === 0 ? 'primary' : 'secondary'} size="lg" className="mb-4">
                      {service.title}
                    </Badge>
                    <Heading level={2} className="mb-4">
                      {service.title}
                    </Heading>
                    <p className="text-primary-400 font-semibold mb-4">{service.subtitle}</p>
                    <Text className="text-dark-300 mb-8">
                      {service.description}
                    </Text>

                    {/* Features */}
                    <div className="mb-8">
                      <h4 className="text-lg font-semibold text-white mb-4">Key Features</h4>
                      <ul className="space-y-3">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex gap-3 items-start">
                            <FaCheckCircle className="text-primary-400 mt-1 flex-shrink-0" />
                            <span className="text-dark-300">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Benefits */}
                    <div className="mb-8">
                      <h4 className="text-lg font-semibold text-white mb-4">Benefits</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {service.benefits.map((benefit, i) => (
                          <div key={i} className="flex gap-2 items-start">
                            <span className="text-primary-400 text-lg">✓</span>
                            <span className="text-dark-300 text-sm">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="mb-8">
                      <h4 className="text-lg font-semibold text-white mb-4">Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech, i) => (
                          <Badge key={i} variant="primary" size="sm">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button size="lg" className="group">
                      {service.cta}
                      <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>

                  {/* Image/Video */}
                  <motion.div
                    className={`rounded-3xl overflow-hidden shadow-2xl ${idx % 2 === 1 ? 'lg:order-1' : ''}`}
                    initial={{ opacity: 0, scale: 0.8, x: idx % 2 === 0 ? 50 : -50 }}
                    animate={servicesInView ? { opacity: 1, scale: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    <div className="bg-gradient-to-br from-primary-500/20 to-secondary-600/20 p-8 min-h-80 flex items-center justify-center rounded-3xl">
                      <div className="text-6xl opacity-30">
                        {service.icon === 'FaBoxes' && '📦'}
                        {service.icon === 'FaNetworkWired' && '🌐'}
                        {service.icon === 'FaTruck' && '🚚'}
                        {service.icon === 'FaDatabase' && '💾'}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* Comparison Section */}
      <Section variant="gradient">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-16"
          >
            <Heading level={2} className="mb-4">
              Why Our Solutions Stand Out
            </Heading>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={containerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {[
              { title: 'AI-Powered', desc: 'Machine learning predicts patterns and automates decisions' },
              { title: 'Hyperlocal', desc: 'On-site management ensures immediate availability' },
              { title: 'Unified', desc: 'All systems integrated in one intelligent platform' },
              { title: 'Real-time', desc: '24/7 analytics and instant visibility across operations' },
            ].map((item, idx) => (
              <motion.div key={idx} variants={itemVariant}>
                <Card>
                  <div className="flex gap-4">
                    <div className="text-3xl">
                      {idx === 0 && '🧠'}
                      {idx === 1 && '📍'}
                      {idx === 2 && '🔗'}
                      {idx === 3 && '⚡'}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                      <Text variant="muted" size="sm">{item.desc}</Text>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Choose the Solution That Fits Your Business"
        description="Each solution is customizable to your unique requirements. Let's find the perfect fit for your supply chain."
        buttonText="Request a Demo"
        videoSegment={VIDEO_SEGMENTS.cta}
      />
    </>
  )
}
