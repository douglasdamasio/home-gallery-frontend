# Home Gallery - Frontend 🖼️

Frontend application for Home Gallery - Modern Google Photos-like interface for viewing local photos and videos.

## Technologies

- React 18
- TypeScript
- Vite
- CSS Grid
- Fetch API

## Features

- ✅ Modern Google Photos / iOS Photos-like interface
- ✅ Date grouping (Today, Yesterday, Month/Year)
- ✅ Infinite scroll with lazy loading
- ✅ Fullscreen modal viewer
- ✅ Keyboard navigation (← →)
- ✅ Type filters (photos/videos)
- ✅ Date filters
- ✅ Skeleton loading during load
- ✅ Responsive design

## Requirements

- Node.js 18+
- npm or yarn

```bash
node --version
npm --version
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/home-gallery-frontend.git
cd home-gallery-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Backend API

Edit the `src/api.ts` file and configure the backend URL:

```typescript
const API_BASE_URL = "http://127.0.0.1:8000";
```

## Running

### Development Mode

```bash
npm run dev
```

The frontend will be running at: `http://127.0.0.1:5173`

### Production Build

```bash
npm run build
```

Optimized files will be in: `dist/`

### Build Preview

```bash
npm run preview
```

## File Structure

```
frontend/
├── src/
│   ├── main.tsx           # Entry point
│   ├── App.tsx            # Main component
│   ├── api.ts             # API client
│   ├── components/
│   │   ├── Gallery.tsx           # Main gallery
│   │   ├── MediaGrid.tsx         # Media grid
│   │   ├── MediaThumbnail.tsx    # Individual item
│   │   ├── ModalViewer.tsx       # Fullscreen viewer
│   │   ├── Header.tsx            # Header
│   │   ├── DateRangeFilter.tsx   # Date filter
│   │   ├── TimelineView.tsx      # Timeline view
│   │   └── ProgressiveImage.tsx  # Progressive loading
│   └── hooks/
│       └── useLazyLoad.ts        # Lazy loading hook
├── package.json
├── tsconfig.json
├── vite.config.ts
└── index.html
```

## Main Components

### Gallery
Main component that orchestrates the entire gallery:
- Manages media state
- Implements infinite scroll
- Controls filters and modal

### MediaGrid
Responsive grid that displays thumbnails:
- CSS Grid with auto-fill
- Date grouping
- Image lazy loading

### MediaThumbnail
Individual gallery item:
- Progressive loading
- Skeleton while loading
- Video badges

### ModalViewer
Fullscreen viewer:
- Keyboard navigation
- Zoom and pan (future)
- EXIF information
- Native video player

### DateRangeFilter
Date range filter:
- Start and end calendar
- Date validation
- Filter reset

### TimelineView
Timeline view:
- Date grouping
- Section headers
- Smooth scrolling

## Keyboard Shortcuts

In the viewer modal:
- `ESC` - Close modal
- `←` - Previous media
- `→` - Next media

## Configuration

### API Base URL

Edit `src/api.ts`:

```typescript
const API_BASE_URL = "http://your-server.com:8000";
```

### Items per Page

Edit `src/components/Gallery.tsx`:

```typescript
const ITEMS_PER_PAGE = 100; // Adjust as needed
```

### Thumbnail Size

Edit `src/components/MediaGrid.css`:

```css
.media-grid {
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
}
```

## Performance

### Lazy Loading
- Images loaded only when visible
- Intersection Observer API
- Configurable threshold

### Infinite Scroll
- Loads more items when reaching the end
- Debounce to avoid duplicate requests
- Visual loading state

### Optimizations
- Optimized thumbnails (never loads original files in grid)
- Skeleton loading for visual feedback
- Memoization of heavy components
- CSS Grid for efficient layout

## Development

### Adding a new filter

1. Add state in `Gallery.tsx`
2. Create filter component
3. Pass to API in `api.ts`

### Customize theme

Edit `src/index.css`:

```css
:root {
  --primary-color: #007aff;
  --background-color: #000;
  --text-color: #fff;
}
```

### Adding a new view

1. Create component in `src/components/`
2. Add route or toggle in `App.tsx`
3. Style with CSS module or dedicated .css file

## Troubleshooting

### CORS errors
Make sure the backend is configured with correct CORS:
```python
# backend/settings.py
CORS_ORIGINS = ["http://127.0.0.1:5173"]
```

### Videos not loading
Check if the backend has FFmpeg installed and is generating thumbnails.

### Slow performance
- Reduce `ITEMS_PER_PAGE`
- Check Network tab in DevTools
- Confirm you're using thumbnails and not original files

### Build errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Backend

This frontend works with the Python backend:
- Repository: [home-gallery-backend](https://github.com/YOUR_USERNAME/home-gallery-backend)

## Upcoming Features

- [ ] Text search
- [ ] Advanced filters
- [ ] Favorites
- [ ] Custom albums
- [ ] Sharing
- [ ] Basic photo editing
- [ ] RAW support
- [ ] PWA / Offline support

## License

Free personal use.

---

Developed with ❤️ for local use
