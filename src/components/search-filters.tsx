'use client'

import { Search, Filter, Star } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { usePokemonSearch } from '@/hooks/use-pokemon-search'
import { useFavorites } from '@/hooks/use-favorites'
import { POKEMON_TYPES, SORT_OPTIONS } from '@/lib/constants'

export function SearchFilters() {
  const { filters, updateFilters } = usePokemonSearch()
  const { favorites } = useFavorites()

  const handleSortChange = (value: string) => {
    const [sortBy, sortOrder] = value.split('-') as ['name' | 'id', 'asc' | 'desc']
    updateFilters({ sortBy, sortOrder })
  }

  const handleFavoritesToggle = () => {
    updateFilters({ showFavorites: !filters.showFavorites })
  }

  return (
    <div className="space-y-4 p-6 bg-white border-b">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search Pokemon by name or ID..."
            value={filters.query}
            onChange={(e) => updateFilters({ query: e.target.value })}
            className="pl-10"
            aria-label="Search Pokemon"
          />
        </div>

        {/* Type Filter */}
        <Select
          value={filters.type}
          onChange={(e) => updateFilters({ type: e.target.value })}
          className="w-full sm:w-48"
          aria-label="Filter by Pokemon type"
        >
          <option value="">All Types</option>
          {POKEMON_TYPES.map((type) => (
            <option key={type} value={type}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          ))}
        </Select>

        {/* Sort Options */}
        <Select
          value={`${filters.sortBy}-${filters.sortOrder}`}
          onChange={(e) => handleSortChange(e.target.value)}
          className="w-full sm:w-48"
          aria-label="Sort Pokemon"
        >
          <option value={SORT_OPTIONS.NAME_ASC}>Name A-Z</option>
          <option value={SORT_OPTIONS.NAME_DESC}>Name Z-A</option>
          <option value={SORT_OPTIONS.ID_ASC}>ID Low-High</option>
          <option value={SORT_OPTIONS.ID_DESC}>ID High-Low</option>
        </Select>
      </div>

      {/* Favorites Toggle */}
      <div className="flex items-center justify-between">
        <Button
          variant={filters.showFavorites ? 'default' : 'outline'}
          onClick={handleFavoritesToggle}
          className="flex items-center gap-2"
          aria-label={filters.showFavorites ? 'Hide favorites' : 'Show favorites'}
        >
          <Star className="h-4 w-4" />
          {filters.showFavorites ? 'Hide Favorites' : 'Show Favorites'}
          {favorites.length > 0 && (
            <span className="ml-1 rounded-full bg-white/20 px-2 py-0.5 text-xs">
              {favorites.length}
            </span>
          )}
        </Button>

        {/* Active Filters Display */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Filter className="h-4 w-4" />
          {filters.query && <span>Search: &quot;{filters.query}&quot;</span>}
          {filters.type && <span>Type: {filters.type}</span>}
          {filters.showFavorites && <span>Favorites only</span>}
        </div>
      </div>
    </div>
  )
}
