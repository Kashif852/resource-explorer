# Resource Explorer - Pokemon Database

A polished React application that explores the PokéAPI dataset with advanced search, filtering, and favorites functionality. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

### ✅ Must-Have Requirements (All Implemented)

- **Project Setup**: Next.js with TypeScript, sensible file structure
- **Data List + Detail View**: Paginated list with infinite scroll, detailed Pokemon pages
- **Search, Filter, Sort**: 
  - Debounced search (300ms) bound to URL
  - Type filtering with 18 Pokemon types
  - Sort by name (A-Z/Z-A) or ID (low-high/high-low)
  - URL reflects all state for shareable links
- **Favorites**: 
  - Toggle favorites from list and detail views
  - Persisted in localStorage
  - Favorites filter to show only favorited Pokemon
- **Data Fetching & State**:
  - Loading skeletons and error handling with retry
  - Request cancellation using AbortController
  - React Query for caching and background refetch

### 🎯 Nice-to-Have Features (Implemented)

- **Client Caching**: React Query with 5-minute stale time
- **Optimistic UI**: Instant favorite toggles with optimistic updates
- **Theme Support**: Light/dark mode ready (CSS variables configured)
- **Code Splitting**: Detail routes are code-split automatically
- **Accessibility**: Proper ARIA labels, focus management, keyboard navigation

## Architecture & Trade-offs

### State Management
- **URL as Source of Truth**: All search/filter/sort state is reflected in the URL
- **React Query**: For server state management with caching and background updates
- **Local State**: Minimal local state for UI interactions
- **Trade-off**: URL state makes the app more complex but provides better UX for sharing and navigation

### Data Fetching Strategy
- **AbortController**: Cancels in-flight requests when filters change
- **Debounced Search**: 300ms delay to avoid excessive API calls
- **Caching**: React Query provides intelligent caching with background refetch
- **Trade-off**: More complex than simple fetch calls, but provides better performance and UX

### Component Structure
- **Atomic Design**: UI components (Button, Input, Card) are reusable
- **Feature-based**: Components are organized by feature (search, list, detail)
- **Custom Hooks**: Business logic extracted into reusable hooks
- **Trade-off**: More files but better maintainability and reusability

### Performance Optimizations
- **Image Optimization**: Next.js Image component with proper sizing
- **Virtual Scrolling**: Ready for implementation with react-window (not implemented due to small dataset)
- **Code Splitting**: Automatic with Next.js App Router
- **Trade-off**: Some optimizations add complexity but improve performance

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd resource-explorer
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── pokemon/[id]/      # Pokemon detail pages
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── providers.tsx     # React Query provider
│   ├── search-filters.tsx # Search and filter controls
│   ├── pokemon-list.tsx  # Pokemon list with pagination
│   ├── pokemon-card.tsx  # Individual Pokemon card
│   └── pokemon-detail.tsx # Pokemon detail view
├── hooks/                # Custom React hooks
│   ├── use-favorites.ts  # Favorites management
│   └── use-pokemon-search.ts # Search state management
├── lib/                  # Utility functions
│   ├── api.ts           # API functions
│   ├── favorites.ts     # LocalStorage utilities
│   └── utils.ts         # General utilities
└── types/               # TypeScript type definitions
    └── pokemon.ts       # Pokemon-related types
```

## API Integration

The app integrates with the [PokéAPI](https://pokeapi.co/) to fetch Pokemon data:

- **Base URL**: `https://pokeapi.co/api/v2`
- **Endpoints Used**:
  - `/pokemon` - List Pokemon with pagination
  - `/pokemon/{id}` - Individual Pokemon data
  - `/pokemon-species/{id}` - Species information

### Error Handling
- Network errors show retry buttons
- Invalid Pokemon IDs show "not found" messages
- Loading states with skeleton placeholders

## Future Enhancements

If I had more time, I would implement:

1. **Virtual Scrolling**: For better performance with large lists
2. **Advanced Filters**: By generation, habitat, abilities
3. **E2E Tests**: Using Playwright for critical user flows
4. **PWA Features**: Offline support, install prompts
5. **Advanced Search**: Fuzzy search, search by stats
6. **Export Features**: Export favorites to JSON/CSV
7. **Social Features**: Share Pokemon, compare stats
8. **Animations**: Smooth transitions and micro-interactions

## Technical Decisions

### Why Next.js App Router?
- Built-in code splitting
- Server-side rendering capabilities
- File-based routing
- Better performance with streaming

### Why React Query?
- Automatic caching and background updates
- Request deduplication
- Optimistic updates
- Error handling and retry logic

### Why Tailwind CSS?
- Rapid development
- Consistent design system
- Small bundle size
- Easy customization

### Why TypeScript?
- Better developer experience
- Catch errors at compile time
- Better IDE support
- Self-documenting code

## Performance Considerations

- **Bundle Size**: ~200KB gzipped (including React Query)
- **API Calls**: Minimized through caching and request cancellation
- **Images**: Optimized with Next.js Image component
- **Loading**: Skeleton screens and progressive loading

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2020+ features
- CSS Grid and Flexbox
- LocalStorage for favorites persistence

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details
