import { motion } from 'framer-motion'
import { useInView } from '../hooks/index'
import { Section, Container, Heading, Text, Button, Card, GradientText, Badge } from './BaseComponents'
import { containerVariant, itemVariant, slideUpVariant } from '../animations/framerVariants'
import { CloudinaryVideo } from './VideoComponents'

// Hero Section - Premium light theme with gradient background
export const HeroSection = ({ title, subtitle, description, videoSegment, cta1Text, cta1Link, cta2Text, cta2Link }) => {
  return (
    <Section variant="greenGradient" className="min-h-[calc(100vh-80px)] flex items-center relative overflow-hidden">
      {/* Animated Background Elements - Premium glassmorphic orbs */}
      <motion.div
        className="absolute top-20 -right-40 w-96 h-96 bg-primary-500/15 rounded-full blur-3xl"
        animate={{ y: [0, 40, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 -left-40 w-96 h-96 bg-accent-400/10 rounded-full blur-3xl"
        animate={{ y: [0, -40, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          variants={containerVariant}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.div variants={itemVariant}>
            <Badge variant="primary">Premium Supply Chain Automation</Badge>
          </motion.div>

          <motion.div variants={itemVariant}>
            <Heading level={1} variant="gradient" className="!leading-[1.2]">
              {title}
            </Heading>
          </motion.div>

          <motion.div variants={itemVariant}>
            <Text size="lg" className="text-secondary-600">
              {description}
            </Text>
          </motion.div>

          <motion.div variants={itemVariant} className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg">{cta1Text || 'Get Started'}</Button>
            <Button variant="outline" size="lg">{cta2Text || 'Learn More'}</Button>
          </motion.div>

          {/* Stats Preview */}
          <motion.div variants={itemVariant} className="grid grid-cols-3 gap-4 pt-8 border-t border-dark-700">
            <div>
              <p className="text-2xl font-bold text-primary-400">150+</p>
              <p className="text-sm text-dark-400">Partners</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary-400">99.8%</p>
              <p className="text-sm text-dark-400">Uptime</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary-400">24/7</p>
              <p className="text-sm text-dark-400">Support</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Video/Image */}
        {videoSegment && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-3xl overflow-hidden shadow-2xl"
          >
            <CloudinaryVideo segment={videoSegment} className="h-full" />
          </motion.div>
        )}
      </Container>
    </Section>
  )
}

// Stats Section - Premium light theme with gradient
export const StatsSection = ({ stats }) => {
  return (
    <Section variant="light" className="py-16 md:py-24">
      <Container>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {stats.map((stat, idx) => (
            <motion.div key={idx} variants={itemVariant} className="text-center">
              <motion.p
                className="text-4xl md:text-5xl font-bold text-primary-600 mb-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: '-50px' }}
              >
                {stat.value}
                {stat.suffix}
              </motion.p>
              <p className="text-secondary-600">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  )
}

// Features Grid Section
export const FeaturesSection = ({ title, features }) => {
  const [ref, isInView] = useInView({ once: true, threshold: 0.1 })

  return (
    <Section ref={ref} variant="default">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Heading level={2}>{title}</Heading>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariant}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {features.map((feature, idx) => (
            <motion.div key={idx} variants={itemVariant}>
              <Card className="h-full flex flex-col">
                <div className="text-4xl mb-4 text-primary-500">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">{feature.title}</h3>
                <Text variant="body" className="flex-1">
                  {feature.description}
                </Text>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  )
}

// Testimonials Section - Premium light theme
export const TestimonialsSection = ({ testimonials }) => {
  const [ref, isInView] = useInView({ once: true })

  return (
    <Section ref={ref} variant="default">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <Heading level={2}>What Our Clients Say</Heading>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariant}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {testimonials.map((testimonial, idx) => (
            <motion.div key={idx} variants={itemVariant}>
              <Card className="h-full">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-amber-400">★</span>
                  ))}
                </div>
                <p className="text-secondary-700 mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-secondary-900">{testimonial.name}</p>
                    <p className="text-sm text-secondary-500">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  )
}

// CTA Section - Premium light theme with backdrop
export const CTASection = ({ title, description, buttonText, videoSegment }) => {
  return (
    <Section variant="greenGradient" className="relative overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-primary-400/5 via-transparent to-accent-300/5"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <Container className="relative z-10 text-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 max-w-2xl mx-auto"
        >
          <Heading level={2} variant="gradient">
            {title}
          </Heading>
          <Text size="lg" className="text-secondary-600">
            {description}
          </Text>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button size="lg" className="mx-auto">
              {buttonText || 'Get Started Today'}
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  )
}
