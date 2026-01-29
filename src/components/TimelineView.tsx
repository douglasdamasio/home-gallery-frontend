import React, { useState } from 'react'
import { MediaItem, getThumbnailUrl, getBlurThumbnailUrl } from '../api'
import { useLazyLoad } from '../hooks/useLazyLoad'
import ProgressiveImage from './ProgressiveImage'
import './TimelineView.css'

interface TimelineViewProps {
  items: MediaItem[]
  onMediaClick: (media: MediaItem, index: number) => void
  onFavoriteChange?: (mediaId: string, isFavorite: boolean) => void
}

interface TimelineGroup {
  year: number
  month: number
  date: string
  items: MediaItem[]
}

export default function TimelineView({ items, onMediaClick, onFavoriteChange }: TimelineViewProps) {
  // Group items by date (day level)
  const timelineGroups = groupByTimeline(items)

  const handleMediaClick = (item: MediaItem) => {
    const index = items.indexOf(item)
    onMediaClick(item, index)
  }

  return (
    <div className="timeline-view">
      <div className="timeline-line"></div>
      
      {timelineGroups.map((group, groupIndex) => (
        <div key={`${group.year}-${group.month}-${group.date}`} className="timeline-group">
          {/* Year marker */}
          {(groupIndex === 0 || timelineGroups[groupIndex - 1].year !== group.year) && (
            <div className="timeline-year-marker">
              <div className="timeline-year-badge">
                <span className="year-number">{group.year}</span>
              </div>
            </div>
          )}

          {/* Date marker */}
          <div className="timeline-date-marker">
            <div className="timeline-marker-dot"></div>
            <div className="timeline-date-info">
              <span className="timeline-date">{group.date}</span>
              <span className="timeline-count">{group.items.length} {group.items.length === 1 ? 'item' : 'items'}</span>
            </div>
          </div>

          {/* Media items */}
          <div className="timeline-items">
            {group.items.map((item) => (
              <TimelineItem
                key={item.id}
                media={item}
                onClick={() => handleMediaClick(item)}
                onFavoriteChange={onFavoriteChange}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

interface TimelineItemProps {
  media: MediaItem
  onClick: () => void
  onFavoriteChange?: (mediaId: string, isFavorite: boolean) => void
}

function TimelineItem({ media, onClick, onFavoriteChange }: TimelineItemProps) {
  const [isFavorite, setIsFavorite] = useState(media.is_favorite === 1)
  const [isTogglingFavorite, setIsTogglingFavorite] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  
  // Lazy loading inteligente
  const { targetRef, hasIntersected } = useLazyLoad({ rootMargin: '500px' })
  
  const thumbnailUrl = getThumbnailUrl(media.id)
  const blurUrl = getBlurThumbnailUrl(media.id)

  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.stopPropagation()
    
    if (isTogglingFavorite) return
    
    setIsTogglingFavorite(true)
    
    try {
      const { toggleFavorite } = await import('../api')
      const result = await toggleFavorite(media.id)
      setIsFavorite(result.is_favorite)
      
      if (onFavoriteChange) {
        onFavoriteChange(media.id, result.is_favorite)
      }
    } catch (error) {
      console.error('Error toggling favorite:', error)
    } finally {
      setIsTogglingFavorite(false)
    }
  }

  // Format time
  const date = new Date(media.date * 1000)
  const hours = date.getHours().toString().padStart(2, '0')
  const minutes = date.getMinutes().toString().padStart(2, '0')
  const time = `${hours}:${minutes}`

  return (
    <div className="timeline-item" onClick={onClick} ref={targetRef}>
      <div className="timeline-item-time">{time}</div>
      <div className="timeline-item-preview">
        {/* Progressive loading: blur → full quality */}
        <ProgressiveImage
          blurSrc={blurUrl}
          fullSrc={thumbnailUrl}
          alt=""
          shouldLoad={hasIntersected}
          onLoad={() => setImageLoaded(true)}
        />
        
        <button
          className={`timeline-favorite-button ${isFavorite ? 'active' : ''}`}
          onClick={handleFavoriteClick}
          disabled={isTogglingFavorite}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>

        {media.type === 'video' && (
          <div className="timeline-video-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        )}
      </div>
    </div>
  )
}

function groupByTimeline(items: MediaItem[]): TimelineGroup[] {
  const groups: Map<string, TimelineGroup> = new Map()
  
  items.forEach(item => {
    const date = new Date(item.date * 1000)
    const year = date.getFullYear()
    const month = date.getMonth()
    const day = date.getDate()
    
    const key = `${year}-${month}-${day}`
    
    if (!groups.has(key)) {
      // Format date label
      const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ]
      
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const itemDate = new Date(year, month, day)
      
      let dateLabel: string
      if (itemDate.getTime() === today.getTime()) {
        dateLabel = 'Today'
      } else {
        const yesterday = new Date(today)
        yesterday.setDate(yesterday.getDate() - 1)
        if (itemDate.getTime() === yesterday.getTime()) {
          dateLabel = 'Yesterday'
        } else {
          dateLabel = `${monthNames[month]} ${day}, ${year}`
        }
      }
      
      groups.set(key, {
        year,
        month,
        date: dateLabel,
        items: []
      })
    }
    
    groups.get(key)!.items.push(item)
  })
  
  return Array.from(groups.values())
}
