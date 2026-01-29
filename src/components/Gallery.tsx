import { useState, useEffect, useRef, useCallback } from 'react'
import { getMediaList, MediaItem } from '../api'
import MediaGrid from './MediaGrid'
import TimelineView from './TimelineView'
import ModalViewer from './ModalViewer'
import { ViewMode } from './Header'
import './Gallery.css'

interface GalleryProps {
  favoritesOnly?: boolean
  dateFrom?: number | null
  dateTo?: number | null
  viewMode?: ViewMode
}

export default function Gallery({ favoritesOnly = false, dateFrom = null, dateTo = null, viewMode = 'grid' }: GalleryProps) {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([])
  const [loading, setLoading] = useState(false)
  const [initialLoadDone, setInitialLoadDone] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null)
  const [selectedIndex, setSelectedIndex] = useState<number>(-1)
  const [showScrollTop, setShowScrollTop] = useState(false)
  
  const sentinelRef = useRef<HTMLDivElement | null>(null)
  const isLoadingRef = useRef(false)
  const galleryRef = useRef<HTMLDivElement | null>(null)

  const loadMedia = useCallback(async () => {
    // Prevent multiple requests
    if (isLoadingRef.current || !hasMore) {
      return
    }

    isLoadingRef.current = true
    setLoading(true)
    setError(null)
    
    const nextPage = page + 1
    
    try {
      const response = await getMediaList(
        nextPage, 
        50, 
        undefined, 
        favoritesOnly,
        dateFrom ?? undefined,
        dateTo ?? undefined
      )
      
      setMediaItems(prev => nextPage === 1 ? response.data : [...prev, ...response.data])
      setPage(nextPage)
      setHasMore(nextPage < response.pagination.pages)
      
      if (!initialLoadDone) {
        setInitialLoadDone(true)
      }
    } catch (error) {
      console.error('Error loading media:', error)
      setError('Error loading media. Please check if the backend is running.')
      setInitialLoadDone(true)
    } finally {
      isLoadingRef.current = false
      setLoading(false)
    }
  }, [page, hasMore, initialLoadDone, favoritesOnly, dateFrom, dateTo])

  // Reset when filters change (but NOT when view mode changes)
  useEffect(() => {
    setPage(0)
    setHasMore(true)
    setMediaItems([])
    setInitialLoadDone(false)
    isLoadingRef.current = false
  }, [favoritesOnly, dateFrom, dateTo])

  // Infinite scroll observer
  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMedia()
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '400px' // Aumentado para carregar mais cedo
      }
    )

    observer.observe(sentinel)

    return () => {
      observer.disconnect()
    }
  }, [loadMedia])

  // Scroll to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 800)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleMediaClick = useCallback((media: MediaItem, index: number) => {
    setSelectedMedia(media)
    setSelectedIndex(index)
  }, [])

  const handleCloseModal = useCallback(() => {
    setSelectedMedia(null)
    setSelectedIndex(-1)
  }, [])

  const handlePrevious = useCallback(() => {
    if (selectedIndex > 0) {
      const newIndex = selectedIndex - 1
      setSelectedIndex(newIndex)
      setSelectedMedia(mediaItems[newIndex])
    }
  }, [selectedIndex, mediaItems])

  const handleNext = useCallback(() => {
    if (selectedIndex < mediaItems.length - 1) {
      const newIndex = selectedIndex + 1
      setSelectedIndex(newIndex)
      setSelectedMedia(mediaItems[newIndex])
    }
  }, [selectedIndex, mediaItems])

  const retryLoad = useCallback(() => {
    setPage(0)
    setHasMore(true)
    setError(null)
    setMediaItems([])
    setInitialLoadDone(false)
    isLoadingRef.current = false
  }, [])

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleFavoriteChange = useCallback((mediaId: string, isFavorite: boolean) => {
    // Update item in local list
    setMediaItems(prev => 
      prev.map(item => 
        item.id === mediaId 
          ? { ...item, is_favorite: isFavorite ? 1 : 0 }
          : item
      )
    )

    // If filtering by favorites and item was unfavorited, remove it from list
    if (favoritesOnly && !isFavorite) {
      setMediaItems(prev => prev.filter(item => item.id !== mediaId))
    }
  }, [favoritesOnly])

  // Group by date (only for grid view)
  const groupedMedia = viewMode === 'grid' ? groupByDate(mediaItems) : {}

  return (
    <div className="gallery" ref={galleryRef}>
      {error && (
        <div className="error-message">
          <p>❌ {error}</p>
          <button onClick={retryLoad}>Try again</button>
        </div>
      )}

      {!loading && initialLoadDone && mediaItems.length === 0 && !error && (
        <div className="empty-state">
          <h2>📸 No photos or videos found</h2>
          <p>Click the "🔄 Rescan" button at the top to scan your external drive.</p>
          <p style={{ marginTop: '20px', fontSize: '14px', color: '#888' }}>
            Make sure you have configured the drive path in <code>backend/settings.py</code>
          </p>
        </div>
      )}

      {viewMode === 'grid' && Object.entries(groupedMedia).map(([dateLabel, items]) => (
        <div key={dateLabel} className="date-group fade-in">
          <h2 className="date-label">{dateLabel}</h2>
          <MediaGrid 
            items={items}
            onMediaClick={handleMediaClick}
            onFavoriteChange={handleFavoriteChange}
            startIndex={mediaItems.indexOf(items[0])}
          />
        </div>
      ))}

      {viewMode === 'timeline' && mediaItems.length > 0 && (
        <TimelineView
          items={mediaItems}
          onMediaClick={handleMediaClick}
          onFavoriteChange={handleFavoriteChange}
        />
      )}

      {loading && !initialLoadDone && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading gallery...</p>
        </div>
      )}

      {loading && initialLoadDone && (
        <div className="loading-more">
          <div className="spinner-small"></div>
          <p>Loading more...</p>
        </div>
      )}

      {!loading && !hasMore && mediaItems.length > 0 && (
        <div className="end-of-list">
          <div className="end-line"></div>
          <p>🎉 You've reached the end!</p>
          <p className="end-subtitle">
            {mediaItems.length} {mediaItems.length === 1 ? 'item' : 'items'} in total
          </p>
        </div>
      )}

      <div ref={sentinelRef} className="sentinel" />

      {showScrollTop && (
        <button 
          className="scroll-to-top"
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>
          </svg>
        </button>
      )}

      {selectedMedia && (
        <ModalViewer
          media={selectedMedia}
          onClose={handleCloseModal}
          onPrevious={selectedIndex > 0 ? handlePrevious : undefined}
          onNext={selectedIndex < mediaItems.length - 1 ? handleNext : undefined}
        />
      )}
    </div>
  )
}

function groupByDate(items: MediaItem[]): Record<string, MediaItem[]> {
  const groups: Record<string, MediaItem[]> = {}
  
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)
  
  today.setHours(0, 0, 0, 0)
  yesterday.setHours(0, 0, 0, 0)

  items.forEach(item => {
    const date = new Date(item.date * 1000)
    date.setHours(0, 0, 0, 0)
    
    let label: string
    
    if (date.getTime() === today.getTime()) {
      label = 'Today'
    } else if (date.getTime() === yesterday.getTime()) {
      label = 'Yesterday'
    } else {
      const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ]
      label = `${monthNames[date.getMonth()]} ${date.getFullYear()}`
    }

    if (!groups[label]) {
      groups[label] = []
    }
    groups[label].push(item)
  })

  return groups
}
