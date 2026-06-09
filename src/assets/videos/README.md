# Video Assets

This directory contains video files used throughout the SourceAsia website.

## Required Files

### placeholder.mp4
A reusable placeholder video file (~5-10 seconds, 1920x1080 minimum resolution)

**Used in:**
- Hero Section (premium opening)
- Process stages (Discovery, Strategy, Development, Testing, Deployment, Support)
- CTA Section (conversion moment)

**Specifications:**
- Format: MP4 (H.264 video codec)
- Resolution: 1920x1080 or higher
- Duration: 5-10 seconds
- File Size: Optimized for web (< 10MB recommended)
- Aspect Ratio: 16:9

## How to Add Your Video

### Option 1: Use FFmpeg to Create a Placeholder
```bash
# Install FFmpeg if not already installed
# Create a simple test pattern video (10 seconds, 1920x1080)
ffmpeg -f lavfi -i color=c=green:s=1920x1080:d=10 -f lavfi -i sine=f=1000:d=10 placeholder.mp4
```

### Option 2: Use an Existing Video
Download any MP4 video from:
- Unsplash Videos: https://unsplash.com/videos
- Pexels Videos: https://www.pexels.com/videos/
- Pixabay Videos: https://pixabay.com/videos/

Then place it in this directory as `placeholder.mp4`

### Option 3: Use Public Placeholder Service
Current fallback uses: `https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=675&fit=crop` (image placeholder)

To use actual video, replace the `PLACEHOLDER_URL` in `src/data/videoConfig.js`

## Configuration

The video is configured in `src/data/videoConfig.js`:

```javascript
const PLACEHOLDER_URL = '/videos/placeholder.mp4'
```

Videos are:
- **Lazy-loaded** via `useLazyLoad` hook using IntersectionObserver
- **Responsive** with aspect ratio preservation
- **Accessible** with fallback thumbnails and reduced-motion support

## Notes

- Placeholder videos are positioned strategically in Hero, Process, and CTA sections only
- Not used in Service cards or other list views for performance
- All videos support autoplay with sound muted
- Videos degrade gracefully to thumbnail images for users with reduced motion preference
