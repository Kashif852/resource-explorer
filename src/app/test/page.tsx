'use client'

import { PokemonCard } from '@/components/pokemon-card'

// Mock Pokemon data for testing
const mockPokemon = {
  id: 1,
  name: "bulbasaur",
  height: 7,
  weight: 69,
  base_experience: 64,
  sprites: {
    front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    front_shiny: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/1.png",
    other: {
      "official-artwork": {
        front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png"
      }
    }
  },
  types: [
    {
      slot: 1,
      type: {
        name: "grass",
        url: "https://pokeapi.co/api/v2/type/12/"
      }
    },
    {
      slot: 2,
      type: {
        name: "poison",
        url: "https://pokeapi.co/api/v2/type/4/"
      }
    }
  ],
  stats: [
    {
      base_stat: 45,
      effort: 0,
      stat: {
        name: "hp",
        url: "https://pokeapi.co/api/v2/stat/1/"
      }
    },
    {
      base_stat: 49,
      effort: 0,
      stat: {
        name: "attack",
        url: "https://pokeapi.co/api/v2/stat/2/"
      }
    }
  ],
  abilities: [
    {
      ability: {
        name: "overgrow",
        url: "https://pokeapi.co/api/v2/ability/65/"
      },
      is_hidden: false,
      slot: 1
    }
  ],
  species: {
    name: "bulbasaur",
    url: "https://pokeapi.co/api/v2/pokemon-species/1/"
  }
}

export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-600 mb-8">Tailwind Test Page</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Test Card 1 */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Test Card 1</h2>
            <p className="text-gray-600 mb-4">This is a test card to verify Tailwind CSS is working.</p>
            <div className="flex space-x-2">
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">Blue Badge</span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Green Badge</span>
            </div>
          </div>

          {/* Test Card 2 */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Test Card 2</h2>
            <p className="text-gray-600 mb-4">Another test card with different styling.</p>
            <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors">
              Test Button
            </button>
          </div>

          {/* Test Card 3 */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Test Card 3</h2>
            <p className="text-gray-600 mb-4">Third test card for verification.</p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>
        </div>

        <div className="mt-8 p-4 bg-yellow-100 border border-yellow-300 rounded">
          <p className="text-yellow-800">
            If you can see this styled content, Tailwind CSS is working correctly!
          </p>
        </div>

        {/* Test PokemonCard */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">PokemonCard Test</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <PokemonCard pokemon={mockPokemon} />
          </div>
        </div>
      </div>
    </div>
  )
}
