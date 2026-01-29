import { useState, useEffect } from 'react'
import './ProgressiveImage.css'

interface ProgressiveImageProps {
  blurSrc: string
  fullSrc: string
  alt?: string
  className?: string
  onLoad?: () => void
  onError?: () => void
  shouldLoad?: boolean // Controls when to start loading
}

/**
 * Progressive image component that loads blur thumbnail first, then full quality
 * Provides smooth transition and better perceived performance
 */
export default function ProgressiveImage({ 
  blurSrc, 
  fullSrc, 
  alt = '', 
  className = '',
  onLoad,
  onError,
  shouldLoad = true
}: ProgressiveImageProps) {
  const [blurLoaded, setBlurLoaded] = useState(false)
  const [fullLoaded, setFullLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)

  // Reset state when src changes
  useEffect(() => {
    setBlurLoaded(false)
    setFullLoaded(false)
    setHasError(false)
  }, [blurSrc, fullSrc])

  const handleBlurLoad = () => {
    setBlurLoaded(true)
  }

  const handleFullLoad = () => {
    setFullLoaded(true)
    onLoad?.()
  }

  const handleError = () => {
    setHasError(true)
    onError?.()
  }

  if (hasError) {
    return null
  }

  return (
    <div className={`progressive-image-container ${className}`}>
      {/* Blur image - loads first, very small and fast */}
      {shouldLoad && (
        <img
          src={blurSrc}
          alt={alt}
          className={`progressive-image blur ${blurLoaded ? 'loaded' : ''}`}
          onLoad={handleBlurLoad}
          onError={handleError}
          loading="eager"
        />
      )}
      
      {/* Full quality image - loads after, replaces blur when ready */}
      {shouldLoad && blurLoaded && (
        <img
          src={fullSrc}
          alt={alt}
          className={`progressive-image full ${fullLoaded ? 'loaded' : ''}`}
          onLoad={handleFullLoad}
          onError={handleError}
        />
      )}
    </div>
  )
}
