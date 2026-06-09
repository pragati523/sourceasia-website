// Video configuration for local placeholders
// These segments use a reusable placeholder video file
const PLACEHOLDER_URL = '/videos/placeholder.mp4'
const PLACEHOLDER_THUMB = 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=675&fit=crop'

export const CLOUDINARY_CONFIG = {
  cloudName: 'devvn5ota',
  folder: '5de01daf5068cabd9ba192eeb751db29',
}

// Video segments using local placeholders
// These are strategically positioned for storytelling (Hero, Process, CTA only)
export const VIDEO_SEGMENTS = {
  // Hero section - premium opening with strongest visual impact
  hero: {
    url: PLACEHOLDER_URL,
    thumbnail: PLACEHOLDER_THUMB,
    duration: 6,
    aspectRatio: '16/9',
  },
  
  // About section - no video, kept for compatibility
  about: {
    url: null,
    thumbnail: PLACEHOLDER_THUMB,
    duration: 0,
    aspectRatio: '16/9',
  },
  
  // Services - no video in list view
  services: {
    url: null,
    thumbnail: PLACEHOLDER_THUMB,
    duration: 0,
    aspectRatio: '1/1',
  },

  // Process sections - different stages (Discovery, Strategy, Dev, Testing, Deploy, Support)
  processDiscovery: {
    url: PLACEHOLDER_URL,
    duration: 3,
  },
  
  processStrategy: {
    url: PLACEHOLDER_URL,
    duration: 4,
  },
  
  processDevelopment: {
    url: PLACEHOLDER_URL,
    duration: 3,
  },
  
  processTesting: {
    url: PLACEHOLDER_URL,
    duration: 3,
  },
  
  processDeployment: {
    url: PLACEHOLDER_URL,
    duration: 4,
  },
  
  processSupport: {
    url: PLACEHOLDER_URL,
    duration: 3,
  },

  // CTA - most inspiring segment for conversion
  cta: {
    url: PLACEHOLDER_URL,
    thumbnail: PLACEHOLDER_THUMB,
    duration: 6,
    aspectRatio: '16/9',
  },
}

// Helper function to get optimized video URL with quality parameters
export const getOptimizedVideoUrl = (segment, quality = 'auto') => {
  const baseUrl = segment.url || ''
  const qualityMap = {
    low: 'q_auto:low,w_640',
    medium: 'q_auto:good,w_1280',
    high: 'q_auto:best,w_1920',
    auto: 'q_auto:best',
  }
  
  return baseUrl.replace('c_scale,w_', qualityMap[quality] + ',w_')
}

// Helper to get alternative formats (WebM for better compression)
export const getVideoFormats = (baseUrl) => {
  return {
    mp4: baseUrl,
    webm: baseUrl.replace('.mp4', '.webm'),
    poster: baseUrl.replace('.mp4', '-thumb.jpg'),
  }
}
