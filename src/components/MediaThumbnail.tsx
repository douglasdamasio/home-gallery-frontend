import { useState } from 'react'
import { MediaItem, getThumbnailUrl, getBlurThumbnailUrl, toggleFavorite } from '../api'
import { useLazyLoad } from '../hooks/useLazyLoad'
import ProgressiveImage from './ProgressiveImage'
import './MediaThumbnail.css'

interface MediaThumbnailProps {
  media: MediaItem
  onClick: () => void
  onFavoriteChange?: (mediaId: string, isFavorite: boolean) => void
}

export default function MediaThumbnail({ media, onClick, onFavoriteChange }: MediaThumbnailProps) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)
  const [isFavorite, setIsFavorite] = useState(media.is_favorite === 1)
  const [isTogglingFavorite, setIsTogglingFavorite] = useState(false)
  
  // Lazy loading inteligente - só carrega quando próximo da viewport
  const { targetRef, hasIntersected } = useLazyLoad({ rootMargin: '400px' })

  const thumbnailUrl = getThumbnailUrl(media.id)
  const blurUrl = getBlurThumbnailUrl(media.id)

  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.stopPropagation() // Prevenir abertura do modal
    
    if (isTogglingFavorite) return
    
    setIsTogglingFavorite(true)
    
    try {
      const result = await toggleFavorite(media.id)
      setIsFavorite(result.is_favorite)
      
      // Notificar componente pai
      if (onFavoriteChange) {
        onFavoriteChange(media.id, result.is_favorite)
      }
    } catch (error) {
      console.error('Erro ao favoritar:', error)
    } finally {
      setIsTogglingFavorite(false)
    }
  }

  return (
    <div className="media-thumbnail" onClick={onClick} ref={targetRef}>
      <div className="thumbnail-wrapper">
        {!loaded && !error && (
          <div className="thumbnail-skeleton"></div>
        )}
        
        {error ? (
          <div className="thumbnail-error">
            <span>❌</span>
          </div>
        ) : (
          // Progressive loading: blur → full quality
          <ProgressiveImage
            blurSrc={blurUrl}
            fullSrc={thumbnailUrl}
            alt=""
            className="thumbnail-image"
            shouldLoad={hasIntersected}
            onLoad={() => setLoaded(true)}
            onError={() => setError(true)}
          />
        )}

        <button
          className={`favorite-button ${isFavorite ? 'active' : ''} ${isTogglingFavorite ? 'loading' : ''}`}
          onClick={handleFavoriteClick}
          disabled={isTogglingFavorite}
          aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>

        {media.type === 'video' && (
          <div className="video-indicator">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        )}
      </div>
    </div>
  )
}
