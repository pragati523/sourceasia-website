// Services data
export const SERVICES = [
  {
    id: 1,
    title: 'SourceStock',
    subtitle: 'Inventory Automation',
    description: 'AI-powered inventory management system that predicts consumption patterns and triggers automatic replenishment before stockouts occur.',
    icon: 'FaBoxes',
    features: [
      'Real-time inventory tracking',
      'Predictive restocking AI',
      'Usage traceability per user & machine',
      'Unified metrics dashboard',
      'Automated purchase orders',
    ],
    benefits: [
      '40% reduction in stockouts',
      '25% improvement in inventory efficiency',
      'Real-time visibility across all locations',
      'Biometric access control',
      'Cost accountability tracking',
    ],
    technologies: ['IoT Sensors', 'Machine Learning', 'Cloud Analytics', 'Mobile App'],
    cta: 'Learn about SourceStock',
  },
  {
    id: 2,
    title: 'BINTRIX ERP',
    subtitle: 'Enterprise Resource Planning',
    description: 'Unified platform integrating sourcing, inventory management, and operations in one intelligent system for seamless business operations.',
    icon: 'FaNetworkWired',
    features: [
      'Integrated inventory & sourcing',
      'Real-time analytics dashboard',
      'Automated procurement workflows',
      'OEE monitoring & alerts',
      'Multi-location management',
    ],
    benefits: [
      'Unified data across departments',
      'Reduced operational complexity',
      'Faster decision-making',
      'Improved vendor relationships',
      'Complete supply chain visibility',
    ],
    technologies: ['Cloud Platform', 'Real-time Analytics', 'API Integration', 'Mobile Access'],
    cta: 'Explore BINTRIX',
  },
  {
    id: 3,
    title: 'VMI Solutions',
    subtitle: 'Vendor-Managed Inventory',
    description: 'On-site inventory management infrastructure ensuring parts are always available with complete traceability and efficiency.',
    icon: 'FaTruck',
    features: [
      'On-site inventory management',
      'Smart dispensing machines',
      'Automated restocking',
      'Real-time stock monitoring',
      'End-to-end supply chain control',
    ],
    benefits: [
      'Zero stockouts guarantee',
      'Reduced inventory carrying costs',
      'Optimized distribution',
      'Improved employee productivity',
      'Enhanced cost accountability',
    ],
    technologies: ['IoT Infrastructure', 'Smart Devices', 'Logistics Platform', 'Analytics Engine'],
    cta: 'Discover VMI',
  },
  {
    id: 4,
    title: 'Data Integration',
    subtitle: 'Unified Analytics',
    description: 'Centralized data platform consolidating information from multiple systems, providing actionable insights and real-time visibility.',
    icon: 'FaDatabase',
    features: [
      '24/7 analytics access',
      'Custom report generation',
      'Real-time data sync',
      'Historical trend analysis',
      'Predictive insights',
    ],
    benefits: [
      'Better decision-making',
      'Proactive problem resolution',
      'Improved planning',
      'Risk identification',
      'Performance optimization',
    ],
    technologies: ['Data Pipeline', 'BI Tools', 'Cloud Storage', 'API Connections'],
    cta: 'View Analytics Features',
  },
]

// Industries served
export const INDUSTRIES = [
  {
    id: 1,
    name: 'Manufacturing',
    description: 'Optimize production floor operations with precise inventory control and real-time machine monitoring.',
    challenges: [
      'Machine downtime due to missing parts',
      'Inventory scattered across locations',
      'Manual tracking and poor visibility',
      'Production delays',
      'Inefficient material usage tracking',
    ],
    solutions: [
      'IoT-enabled smart dispensers on production floor',
      'Real-time OEE monitoring',
      'Automated procurement for critical parts',
      'Unified material tracking',
      'Predictive maintenance support',
    ],
    icon: 'FaWrench',
  },
  {
    id: 2,
    name: 'Automotive',
    description: 'Streamline parts management and assembly line operations with precision and efficiency.',
    challenges: [
      'Complex multi-tier supplier networks',
      'High-value parts tracking',
      'Just-in-time pressures',
      'Quality traceability requirements',
      'Supply chain disruptions',
    ],
    solutions: [
      'Supplier integration platform',
      'Part-level traceability',
      'Automated quality checks',
      'Demand forecasting',
      'Supply chain resilience',
    ],
    icon: 'FaCar',
  },
  {
    id: 3,
    name: 'Pharma & Healthcare',
    description: 'Ensure compliance and critical supply availability with regulated inventory management.',
    challenges: [
      'Strict regulatory requirements',
      'Expiry tracking and waste',
      'Cold chain management',
      'Audit trail requirements',
      'Emergency supply availability',
    ],
    solutions: [
      'Compliance-ready tracking',
      'Automated expiry management',
      'Temperature monitoring',
      'Full audit trails',
      'Critical stock alerts',
    ],
    icon: 'FaHeartPulse',
  },
  {
    id: 4,
    name: 'Electronics & Semiconductors',
    description: 'Handle high-value components with precision inventory and supply chain optimization.',
    challenges: [
      'Component obsolescence',
      'High inventory value',
      'Supply chain complexity',
      'Lead time variability',
      'Traceability requirements',
    ],
    solutions: [
      'Component lifecycle management',
      'Supplier quality monitoring',
      'Demand planning AI',
      'Lead time optimization',
      'Serial number tracking',
    ],
    icon: 'FaCircuitBoard',
  },
]

// Why Choose SourceAsia stats and features
export const STATS = [
  { value: 150, suffix: '+', label: 'Enterprise Partners', icon: 'FaHandshake' },
  { value: 50, suffix: '%', label: 'Avg. Cost Reduction', icon: 'FaTrendingDown' },
  { value: 99.8, suffix: '%', label: 'System Uptime', icon: 'FaCheckCircle' },
  { value: 24, suffix: '/7', label: 'Support Available', icon: 'FaHeadset' },
]

export const WHY_SOURCEASIA_FEATURES = [
  {
    title: 'Hyperlocal Fulfillment',
    description: 'On-site inventory managed by our team, ensuring parts are always available exactly when needed.',
    icon: 'FaMapPin',
  },
  {
    title: 'AI-Powered Predictions',
    description: 'Machine learning algorithms learn consumption patterns and automate optimal restocking.',
    icon: 'FaBrain',
  },
  {
    title: 'Complete Traceability',
    description: 'Every item tracked to user and machine, providing accountability and revealing savings opportunities.',
    icon: 'FaBarcode',
  },
  {
    title: 'Unified Platform',
    description: 'Inventory, HR, and ERP integrated in one intelligent system eliminating data silos.',
    icon: 'FaGitAlt',
  },
  {
    title: 'Real-Time Analytics',
    description: '24/7 access to critical metrics: stock levels, spending, savings, and usage patterns.',
    icon: 'FaChartLine',
  },
  {
    title: 'OEE Excellence',
    description: 'Overall Equipment Effectiveness monitoring with real-time downtime alerts and optimization.',
    icon: 'FaGaugeHigh',
  },
]

// Testimonials
export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Raj Kumar',
    role: 'Operations Director',
    company: 'Leading Auto Manufacturer',
    image: 'https://i.pravatar.cc/150?img=1',
    quote: 'SourceAsia transformed our inventory chaos into organized efficiency. Machine downtime due to missing parts dropped by 70%.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Supply Chain Manager',
    company: 'Industrial Equipment Supplier',
    image: 'https://i.pravatar.cc/150?img=2',
    quote: 'The real-time visibility and predictive restocking saved us substantial costs. Best investment we made this year.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Vikram Singh',
    role: 'Plant Manager',
    company: 'Pharmaceutical Manufacturing',
    image: 'https://i.pravatar.cc/150?img=3',
    quote: 'Compliance tracking became seamless. The system gives us confidence in our audit readiness and supply chain control.',
    rating: 5,
  },
]

// Process/Methodology steps
export const PROCESS_STEPS = [
  {
    title: 'Discovery',
    description: 'We deeply understand your supply chain challenges, current systems, and business objectives.',
    icon: 'FaMagnifyingGlass',
    details: [
      'Site assessment & mapping',
      'Stakeholder interviews',
      'Current system analysis',
      'Pain point identification',
    ],
  },
  {
    title: 'Strategy',
    description: 'Develop a tailored roadmap with clear milestones, success metrics, and implementation timeline.',
    icon: 'FaChessBoard',
    details: [
      'Solution design',
      'ROI projections',
      'Change management plan',
      'Success criteria definition',
    ],
  },
  {
    title: 'Development',
    description: 'Configure and customize the platform to match your unique operational requirements.',
    icon: 'FaCode',
    details: [
      'System configuration',
      'API integration',
      'Custom workflows',
      'Device setup',
    ],
  },
  {
    title: 'Testing',
    description: 'Rigorous testing ensures the system performs reliably under your specific conditions.',
    icon: 'FaVial',
    details: [
      'Functionality testing',
      'Load testing',
      'Security audits',
      'User acceptance testing',
    ],
  },
  {
    title: 'Deployment',
    description: 'Smooth rollout with minimal disruption to your operations and comprehensive staff training.',
    icon: 'FaRocket',
    details: [
      'Phased rollout',
      'Staff training',
      'Data migration',
      'Go-live support',
    ],
  },
  {
    title: 'Support',
    description: 'Continuous optimization and 24/7 support ensuring your success and system reliability.',
    icon: 'FaLifeRing',
    details: [
      '24/7 helpdesk',
      'Performance optimization',
      'Regular updates',
      'Strategic consulting',
    ],
  },
]

// Team members
export const TEAM = [
  {
    id: 1,
    name: 'Founder & CEO',
    role: 'Visionary Leadership',
    image: 'https://i.pravatar.cc/150?img=10',
    bio: 'Pioneering supply chain automation with 20+ years of industry experience.',
  },
  {
    id: 2,
    name: 'CTO',
    role: 'Technology Innovation',
    image: 'https://i.pravatar.cc/150?img=11',
    bio: 'Building scalable AI and IoT solutions for enterprise operations.',
  },
  {
    id: 3,
    name: 'VP Operations',
    role: 'Customer Success',
    image: 'https://i.pravatar.cc/150?img=12',
    bio: 'Ensuring client success and operational excellence across all implementations.',
  },
]
