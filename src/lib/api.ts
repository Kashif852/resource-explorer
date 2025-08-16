import { API_CONFIG } from './constants'
import { Pokemon, PokemonListResponse, PokemonSpecies } from '@/types/pokemon'

class APIError extends Error {
  constructor(
    message: string,
    public status: number,
    public statusText: string
  ) {
    super(message)
    this.name = 'APIError'
  }
}

async function fetchWithErrorHandling<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    })

    if (!response.ok) {
      throw new APIError(
        `API request failed: ${response.statusText}`,
        response.status,
        response.statusText
      )
    }

    return await response.json()
  } catch (error) {
    if (error instanceof APIError) {
      throw error
    }
    throw new APIError(
      `Network error: ${error instanceof Error ? error.message : 'Unknown error'}`,
      0,
      'Network Error'
    )
  }
}

export async function fetchPokemonList(
  offset: number = 0,
  limit: number = 8
): Promise<PokemonListResponse> {
  const url = `${API_CONFIG.BASE_URL}${API_CONFIG.POKEMON_ENDPOINT}?offset=${offset}&limit=${limit}`
  return fetchWithErrorHandling<PokemonListResponse>(url)
}

export async function fetchPokemon(id: number | string): Promise<Pokemon> {
  const url = `${API_CONFIG.BASE_URL}${API_CONFIG.POKEMON_ENDPOINT}/${id}`
  return fetchWithErrorHandling<Pokemon>(url)
}

export async function fetchPokemonSpecies(id: number | string): Promise<PokemonSpecies> {
  const url = `${API_CONFIG.BASE_URL}${API_CONFIG.SPECIES_ENDPOINT}/${id}`
  return fetchWithErrorHandling<PokemonSpecies>(url)
}

export async function searchPokemon(query: string): Promise<Pokemon[]> {
  if (!query.trim()) return []
  
  try {
    // First get the list to search through
    const listResponse = await fetchPokemonList(0, 1000) // Get a large list to search through
    
    // Filter by name or ID
    const filtered = listResponse.results.filter(pokemon => 
      pokemon.name.toLowerCase().includes(query.toLowerCase()) ||
      pokemon.url.split('/').slice(-2)[0].includes(query)
    )
    
    // Get full data for filtered results (limit to first 20 for performance)
    const limitedResults = filtered.slice(0, 20)
    const pokemonData = await Promise.all(
      limitedResults.map(async (pokemon) => {
        const id = pokemon.url.split('/').slice(-2)[0]
        return fetchPokemon(id)
      })
    )
    
    return pokemonData
  } catch (error) {
    console.error('Search error:', error)
    throw error
  }
}

export { APIError }
