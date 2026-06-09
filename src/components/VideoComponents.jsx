import { motion } from 'framer-motion'
import { useLazyLoad, usePrefersReducedMotion } from '../hooks/index'
import React, { useRef, useState } from 'react'

// Optimized Cloudinary Video Component - Handles null URLs gracefully
export const CloudinaryVideo = React.forwardRef(({
  segment,
  autoplay = true,
  muted = true,
  loop = true,
  playsInline = true,
  className = '',
  poster,
  quality = 'auto',
  ...props
}, ref) => {
  const containerRef = useRef(null)
  const isLoaded = useLazyLoad(containerRef)
  const prefersReducedMotion = usePrefersReducedMotion()

  // Don't autoplay if user prefers reduced motion
  const shouldAutoplay = autoplay && !prefersReducedMotion

  // Handle missing video URL - fallback to placeholder image
  if (!segment.url) {
    return (
      <div
        ref={containerRef}
        className={`relative overflow-hidden bg-primary-100 flex items-center justify-center ${className}`}
        style={{ aspectRatio: segment.aspectRatio || '16/9' }}
        {...props}
      >
        {segment.thumbnail && (
          <img 
            src={segment.thumbnail} 
            alt="Video placeholder"
            className="w-full h-full object-cover"
          />
        )}
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: segment.aspectRatio || '16/9' }}
      {...props}
    >
      {isLoaded ? (
        <motion.video
          ref={ref}
          autoPlay={shouldAutoplay}
          muted={muted}
          loop={loop}
          playsInline={playsInline}
          poster={poster || segment.thumbnail}
          className="w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <source src={segment.url} type="video/mp4" />
          <source src={segment.url.replace('.mp4', '.webm')} type="video/webm" />
          Your browser does not support the video tag.
        </motion.video>
      ) : (
        <div className="w-full h-full bg-primary-100 animate-pulse" />
      )}

      {/* Fallback for reduced motion preference */}
      {prefersReducedMotion && (
        <img
          src={poster || segment.thumbnail}
          alt="Video thumbnail"
          className="w-full h-full object-cover"
        />
      )}
    </div>
  )
})
CloudinaryVideo.displayName = 'CloudinaryVideo'

// Video with play button overlay
export const VideoPlayer = ({
  segment,
  title,
  className = '',
  showPlayButton = true,
  ...props
}) => {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlay = () => {
    setIsPlaying(true)
    if (videoRef.current) {
      videoRef.current.play()
    }
  }

  return (
    <div
      ref={containerRef}
      className={`relative group cursor-pointer ${className}`}
      onClick={handlePlay}
    >
      <CloudinaryVideo
        ref={videoRef}
        segment={segment}
        autoplay={false}
        {...props}
      />

      {showPlayButton && !isPlaying && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/50 transition-all"
          whileHover={{ scale: 1.05 }}
        >
          <motion.div
            className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
          </motion.div>
        </motion.div>
      )}

      {title && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <p className="text-white font-semibold">{title}</p>
        </div>
      )}
    </div>
  )
}

export default CloudinaryVideo
