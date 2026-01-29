import { useEffect, useRef } from 'react'
import { MediaItem, getFileUrl } from '../api'
import './ModalViewer.css'

interface ModalViewerProps {
  media: MediaItem
  onClose: () => void
  onPrevious?: () => void
  onNext?: () => void
}

export default function ModalViewer({ media, onClose, onPrevious, onNext }: ModalViewerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowLeft' && onPrevious) {
        onPrevious()
      } else if (e.key === 'ArrowRight' && onNext) {
        onNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose, onPrevious, onNext])

  // Reset video when switching media
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load()
    }
  }, [media.id])

  const fileUrl = getFileUrl(media.id)
  const date = new Date(media.date * 1000)

  return (
    <div className="modal-viewer" onClick={onClose}>
      <div className="modal-backdrop" />
      
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        {onPrevious && (
          <button className="modal-nav modal-nav-prev" onClick={onPrevious}>
            ‹
          </button>
        )}

        {onNext && (
          <button className="modal-nav modal-nav-next" onClick={onNext}>
            ›
          </button>
        )}

        <div className="modal-media">
          {media.type === 'photo' ? (
            <img
              src={fileUrl}
              alt=""
              className="modal-image"
            />
          ) : (
            <video
              ref={videoRef}
              className="modal-video"
              controls
              autoPlay
            >
              <source src={fileUrl} type="video/mp4" />
              Your browser does not support video.
            </video>
          )}
        </div>

        <div className="modal-info">
          <div className="modal-date">
            {date.toLocaleDateString('en-US', {
              day: '2-digit',
              month: 'long',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
          {media.width && media.height && (
            <div className="modal-dimensions">
              {media.width} × {media.height}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
