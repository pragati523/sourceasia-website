import { useState } from 'react'
import { motion } from 'framer-motion'
import { Section, Container, Heading, Text, Button, Card, Badge } from '../components/BaseComponents'
import { HeroSection } from '../components/PageSections'
import { VIDEO_SEGMENTS } from '../data/videoConfig'
import { containerVariant, itemVariant } from '../animations/framerVariants'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa'
import { useInView } from '../hooks/index'

export default function Contact() {
  const [formRef, formInView] = useInView({ once: true })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    industry: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Valid email is required'
    if (!formData.company.trim()) newErrors.company = 'Company name is required'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateForm()

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true)
      setFormData({ name: '', email: '', company: '', industry: '', message: '' })
      setTimeout(() => setSubmitted(false), 3000)
    } else {
      setErrors(newErrors)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Get In Touch"
        description="Have questions? Our team is ready to help you transform your supply chain. Reach out today."
        videoSegment={VIDEO_SEGMENTS.services}
      />

      {/* Contact Form & Info */}
      <Section ref={formRef} variant="default" className="py-16 md:py-24">
        <Container>
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12"
            initial="hidden"
            animate={formInView ? 'visible' : 'hidden'}
            variants={containerVariant}
          >
            {/* Contact Information */}
            <motion.div variants={itemVariant}>
              <div className="space-y-8">
                <div>
                  <Badge variant="primary" size="lg" className="mb-4">
                    CONTACT INFO
                  </Badge>
                  <Heading level={3} className="mb-4">
                    Reach Our Team
                  </Heading>
                  <Text className="text-dark-300">
                    Multiple ways to get in touch with our support and sales teams.
                  </Text>
                </div>

                {/* Contact Details */}
                <div className="space-y-6">
                  {[
                    {
                      icon: FaPhone,
                      label: 'Phone',
                      value: '+91 XXXX XXX XXX',
                      color: 'text-primary-400',
                    },
                    {
                      icon: FaEnvelope,
                      label: 'Email',
                      value: 'hello@sourceasia.co.in',
                      color: 'text-secondary-400',
                    },
                    {
                      icon: FaMapMarkerAlt,
                      label: 'Office',
                      value: 'India, Singapore, USA',
                      color: 'text-blue-400',
                    },
                    {
                      icon: FaClock,
                      label: 'Support',
                      value: '24/7 Available',
                      color: 'text-green-400',
                    },
                  ].map(({ icon: Icon, label, value, color }, idx) => (
                    <motion.div
                      key={idx}
                      className="flex gap-4 items-start"
                      initial={{ opacity: 0, x: -20 }}
                      animate={formInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <div className={`p-3 bg-dark-800 rounded-lg ${color}`}>
                        <Icon size={20} />
                      </div>
                      <div>
                        <p className="text-dark-400 text-sm">{label}</p>
                        <p className="text-white font-semibold">{value}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Social Links */}
                <div className="pt-8 border-t border-dark-700">
                  <p className="text-dark-400 text-sm mb-4">Follow Us</p>
                  <div className="flex gap-4">
                    {[FaLinkedin, FaTwitter, FaFacebook].map((Icon, idx) => (
                      <motion.button
                        key={idx}
                        className="w-10 h-10 bg-dark-800 rounded-full flex items-center justify-center text-dark-300 hover:text-primary-400 hover:bg-dark-700 transition-all"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Icon size={18} />
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={itemVariant}>
              <Card>
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center"
                  >
                    <div className="text-5xl mb-4">✓</div>
                    <Heading level={3} className="mb-2">
                      Thank You!
                    </Heading>
                    <Text className="text-dark-400">
                      We've received your message and will get back to you shortly.
                    </Text>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-white font-semibold mb-2">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-3 text-white focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="Your name"
                      />
                      {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-3 text-white focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="you@company.com"
                      />
                      {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">Company</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-3 text-white focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="Your company"
                      />
                      {errors.company && <p className="text-red-400 text-sm mt-1">{errors.company}</p>}
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">Industry</label>
                      <select
                        name="industry"
                        value={formData.industry}
                        onChange={handleChange}
                        className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-3 text-white focus:border-primary-500 focus:outline-none transition-colors"
                      >
                        <option value="">Select your industry</option>
                        <option value="manufacturing">Manufacturing</option>
                        <option value="automotive">Automotive</option>
                        <option value="pharma">Pharma & Healthcare</option>
                        <option value="electronics">Electronics</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="5"
                        className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-3 text-white focus:border-primary-500 focus:outline-none transition-colors resize-none"
                        placeholder="Tell us about your supply chain challenges..."
                      />
                      {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message}</p>}
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      Send Message
                    </Button>

                    <p className="text-dark-400 text-sm text-center">
                      We'll get back to you within 24 hours during business days.
                    </p>
                  </form>
                )}
              </Card>
            </motion.div>
          </motion.div>
        </Container>
      </Section>

      {/* Map Placeholder */}
      <Section variant="dark" className="py-0">
        <div className="w-full h-96 bg-dark-800 flex items-center justify-center relative overflow-hidden">
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-4xl mb-3">🌍</div>
            <Heading level={4} className="text-dark-400">
              Global Presence
            </Heading>
            <Text className="text-dark-500 mt-2">
              Serving clients across Asia, Europe, and North America
            </Text>
          </motion.div>
        </div>
      </Section>
    </>
  )
}
