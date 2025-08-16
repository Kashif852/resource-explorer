'use client'

import { Star, Heart } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Pokemon } from '@/types/pokemon'
import { formatId, getTypeColor } from '@/lib/utils'
import { useFavorites } from '@/hooks/use-favorites'
import Link from 'next/link'
import Image from 'next/image'

interface PokemonCardProps {
  pokemon: Pokemon
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(pokemon.id)

  console.log('PokemonCard rendering:', pokemon.name, pokemon)

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer h-full">
      <Link href={`/pokemon/${pokemon.id}`}>
        <div className="p-4 h-full flex flex-col">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-semibold text-lg capitalize group-hover:text-blue-600 transition-colors">
                {pokemon.name}
              </h3>
              <p className="text-sm text-gray-500">{formatId(pokemon.id)}</p>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                toggleFavorite(pokemon.id, pokemon.name)
              }}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              {favorite ? (
                <Heart className="h-5 w-5 fill-red-500 text-red-500" />
              ) : (
                <Star className="h-5 w-5" />
              )}
            </Button>
          </div>

          <div className="flex justify-center mb-4 flex-1">
            <div className="relative w-24 h-24 flex-shrink-0">
              <Image
                src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
                alt={pokemon.name}
                fill
                className="object-contain"
                sizes="96px"
                priority={false}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1 mb-3">
            {pokemon.types.map((type) => (
              <Badge
                key={type.type.name}
                className={`${getTypeColor(type.type.name)} text-white border-0 text-xs`}
              >
                {type.type.name}
              </Badge>
            ))}
          </div>

          <div className="text-sm text-gray-600 mt-auto">
            <p>Height: {pokemon.height / 10}m</p>
            <p>Weight: {pokemon.weight / 10}kg</p>
          </div>
        </div>
      </Link>
    </div>
  )
}
