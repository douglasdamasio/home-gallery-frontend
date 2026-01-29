import { MediaItem } from '../api'
import MediaThumbnail from './MediaThumbnail'
import './MediaGrid.css'

interface MediaGridProps {
  items: MediaItem[]
  onMediaClick: (media: MediaItem, index: number) => void
  onFavoriteChange?: (mediaId: string, isFavorite: boolean) => void
  startIndex: number
}

export default function MediaGrid({ items, onMediaClick, onFavoriteChange, startIndex }: MediaGridProps) {
  return (
    <div className="media-grid">
      {items.map((item, idx) => (
        <MediaThumbnail
          key={item.id}
          media={item}
          onClick={() => onMediaClick(item, startIndex + idx)}
          onFavoriteChange={onFavoriteChange}
        />
      ))}
    </div>
  )
}
