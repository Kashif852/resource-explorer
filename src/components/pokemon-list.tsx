'use client'

import { useQuery } from '@tanstack/react-query'
import { useState, useEffect, useMemo } from 'react'
import { PokemonCard } from '@/components/pokemon-card'
import { usePokemonSearch } from '@/hooks/use-pokemon-search'
import { useFavorites } from '@/hooks/use-favorites'
import { Button } from '@/components/ui/button'
import { AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { Pokemon, PokemonListItem } from '@/types/pokemon'
import { PAGINATION, QUERY_CONFIG } from '@/lib/constants'
import { fetchPokemonList, APIError } from '@/lib/api'
import { PokemonCardSkeleton } from '@/components/ui/skeleton'

export function PokemonList() {
  const { filters } = usePokemonSearch()
  const { isFavorite } = useFavorites()
  const [page, setPage] = useState(0)

  // Reset page when filters change
  useEffect(() => {
    setPage(0)
  }, [filters.query, filters.type, filters.showFavorites])

  // Get Pokemon data based on current filters
  const { data: pokemonList, isLoading, error, refetch } = useQuery({
    queryKey: ['pokemon-list', page],
    queryFn: async () => {
      console.log('Fetching Pokemon list...', { page })
      
      try {
        // First, get the list of Pokemon
        const listData = await fetchPokemonList(page * PAGINATION.ITEMS_PER_PAGE, PAGINATION.ITEMS_PER_PAGE)
        console.log('Pokemon list response:', listData)
        
        // Get full data for each Pokemon
        const pokemonWithData = await Promise.all(
          listData.results.map(async (pokemon: PokemonListItem, index: number) => {
            try {
              const id = pokemon.url.split('/').slice(-2)[0]
              console.log(`Fetching Pokemon ${index + 1}/${listData.results.length}: ${pokemon.name} (ID: ${id})`)
              const fullData = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
              if (!fullData.ok) {
                throw new Error(`Failed to fetch Pokemon ${id}: ${fullData.statusText}`)
              }
              const pokemonData = await fullData.json()
              console.log(`Pokemon ${pokemon.name} data fetched successfully:`, pokemonData)
              return pokemonData
            } catch (err) {
              console.error(`Error fetching Pokemon ${pokemon.name}:`, err)
              throw err
            }
          })
        )

        console.log('All Pokemon data fetched successfully:', pokemonWithData.length)
        return { results: pokemonWithData, count: listData.count }
      } catch (err) {
        console.error('Error in Pokemon list query:', err)
        throw err
      }
    },
    enabled: true,
    retry: QUERY_CONFIG.RETRY_ATTEMPTS,
    retryDelay: QUERY_CONFIG.RETRY_DELAY,
    staleTime: QUERY_CONFIG.STALE_TIME,
  })

  console.log('PokemonList render:', { isLoading, error, dataLength: pokemonList?.results?.length, pokemonList })

  // Filter and sort results
  const filteredAndSortedResults = useMemo(() => {
    if (!pokemonList?.results) return []

    let filtered = [...pokemonList.results]

    // Apply search filter
    if (filters.query.trim()) {
      const query = filters.query.toLowerCase().trim()
      filtered = filtered.filter(pokemon => 
        pokemon.name.toLowerCase().includes(query) || 
        pokemon.id.toString().includes(query)
      )
    }

    // Apply type filter
    if (filters.type) {
      filtered = filtered.filter(pokemon =>
        pokemon.types.some((type: { type: { name: string } }) => type.type.name === filters.type)
      )
    }

    // Apply favorites filter
    if (filters.showFavorites) {
      filtered = filtered.filter(pokemon => isFavorite(pokemon.id))
    }

    // Apply sorting
    filtered.sort((a, b) => {
      const aValue = filters.sortBy === 'name' ? a.name : a.id
      const bValue = filters.sortBy === 'name' ? b.name : b.id
      
      if (filters.sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
      }
    })

    return filtered
  }, [pokemonList?.results, filters, isFavorite])

  if (error) {
    const isAPIError = error instanceof APIError
    const errorMessage = isAPIError 
      ? `${error.message} (${error.status})`
      : (error as Error).message

    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
        <h3 className="text-lg font-semibold mb-2">Failed to load Pokemon</h3>
        <p className="text-gray-600 mb-4">{errorMessage}</p>
        <div className="space-x-3">
          <Button onClick={() => refetch()}>Try Again</Button>
          <Button 
            variant="outline" 
            onClick={() => window.location.reload()}
          >
            Reload Page
          </Button>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="text-center p-4">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Loading Pokemon...</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
          {Array.from({ length: PAGINATION.ITEMS_PER_PAGE }).map((_, i) => (
            <PokemonCardSkeleton key={i} />
          ))}
        </div>
      </div>
    )
  }

  if (!filteredAndSortedResults || filteredAndSortedResults.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <AlertCircle className="h-12 w-12 text-gray-400 mb-4" />
        <h3 className="text-lg font-semibold mb-2">No Pokemon found</h3>
        <p className="text-gray-600">
          {filters.query || filters.type || filters.showFavorites 
            ? 'Try adjusting your search or filter criteria'
            : 'No Pokemon available'
          }
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Results count */}
      <div className="px-6 pt-4">
        <p className="text-sm text-gray-600">
          Showing {filteredAndSortedResults.length} Pokemon
          {filters.query && ` matching "${filters.query}"`}
          {filters.type && ` of type ${filters.type}`}
          {filters.showFavorites && ' (favorites only)'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6 auto-rows-fr">
        {filteredAndSortedResults.map((pokemon: Pokemon) => {
          console.log('Rendering Pokemon card:', pokemon.name, pokemon)
          return (
            <PokemonCard key={pokemon.id} pokemon={pokemon} />
          )
        })}
      </div>

      {/* Pagination - only show if not filtering */}
      {pokemonList && !filters.query && !filters.type && !filters.showFavorites && (
        <div className="flex items-center justify-center gap-4 p-6">
          <Button
            variant="outline"
            onClick={() => setPage(Math.max(0, page - 1))}
            disabled={page === 0}
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>
          
          <span className="text-sm text-gray-600">
            Page {page + 1} of {Math.ceil(pokemonList.count / PAGINATION.ITEMS_PER_PAGE)}
          </span>
          
          <Button
            variant="outline"
            onClick={() => setPage(page + 1)}
            disabled={page >= Math.ceil(pokemonList.count / PAGINATION.ITEMS_PER_PAGE) - 1}
          >
            Next
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      )}
    </div>
  )
}
