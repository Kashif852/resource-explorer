'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchPokemon, fetchPokemonSpecies } from '@/lib/api'
import { useFavorites } from '@/hooks/use-favorites'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatId, getTypeColor } from '@/lib/utils'
import { Star, Heart, ArrowLeft, Crown, Zap } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useParams } from 'next/navigation'

export function PokemonDetail() {
  const params = useParams()
  const pokemonId = parseInt(params.id as string)
  const { isFavorite, toggleFavorite } = useFavorites()

  const { data: pokemon, isLoading: pokemonLoading, error: pokemonError } = useQuery({
    queryKey: ['pokemon', pokemonId],
    queryFn: () => fetchPokemon(pokemonId),
    enabled: !!pokemonId,
  })

  const { data: species } = useQuery({
    queryKey: ['pokemon-species', pokemonId],
    queryFn: () => fetchPokemonSpecies(pokemonId),
    enabled: !!pokemonId,
  })

  if (pokemonLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (pokemonError || !pokemon) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Pokemon not found</h2>
        <p className="text-gray-600 mb-4">The Pokemon you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/">
          <Button>Back to List</Button>
        </Link>
      </div>
    )
  }

  const favorite = isFavorite(pokemon.id)
  const englishFlavorText = species?.flavor_text_entries?.find(
    entry => entry.language.name === 'en'
  )?.flavor_text
  const englishGenus = species?.genera?.find(
    genus => genus.language.name === 'en'
  )?.genus

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold capitalize">{pokemon.name}</h1>
          <p className="text-gray-600">{formatId(pokemon.id)}</p>
        </div>
        <Button
          variant="ghost"
          size="lg"
          onClick={() => toggleFavorite(pokemon.id, pokemon.name)}
          className="text-gray-400 hover:text-red-500 transition-colors"
        >
          {favorite ? (
            <Heart className="h-8 w-8 fill-red-500 text-red-500" />
          ) : (
            <Star className="h-8 w-8" />
          )}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Image and Basic Info */}
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-center mb-6">
              <div className="relative w-64 h-64">
                <Image
                  src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
                  alt={pokemon.name}
                  fill
                  className="object-contain"
                  sizes="256px"
                />
              </div>
            </div>

            <div className="space-y-4">
              {/* Types */}
              <div>
                <h3 className="font-semibold mb-2">Types</h3>
                <div className="flex gap-2">
                  {pokemon.types.map((type) => (
                    <Badge
                      key={type.type.name}
                      className={`${getTypeColor(type.type.name)} text-white border-0`}
                    >
                      {type.type.name}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Basic Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Height</p>
                  <p className="font-semibold">{pokemon.height / 10}m</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Weight</p>
                  <p className="font-semibold">{pokemon.weight / 10}kg</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Base Experience</p>
                  <p className="font-semibold">{pokemon.base_experience}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Species</p>
                  <p className="font-semibold capitalize">{pokemon.species.name}</p>
                </div>
              </div>

              {/* Special Status */}
              {(species?.is_legendary || species?.is_mythical) && (
                <div className="flex items-center gap-2">
                  <Crown className="h-5 w-5 text-yellow-500" />
                  <span className="font-semibold text-yellow-600">
                    {species.is_legendary ? 'Legendary' : 'Mythical'} Pokemon
                  </span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Stats and Abilities */}
        <div className="space-y-6">
          {/* Base Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Base Stats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pokemon.stats.map((stat) => (
                  <div key={stat.stat.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="capitalize">{stat.stat.name.replace('-', ' ')}</span>
                      <span className="font-semibold">{stat.base_stat}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Abilities */}
          <Card>
            <CardHeader>
              <CardTitle>Abilities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {pokemon.abilities.map((ability) => (
                  <div
                    key={ability.ability.name}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <span className="capitalize font-medium">
                      {ability.ability.name.replace('-', ' ')}
                    </span>
                    {ability.is_hidden && (
                      <Badge variant="secondary">Hidden</Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Species Info */}
          {species && (
            <Card>
              <CardHeader>
                <CardTitle>Species Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {englishGenus && (
                  <div>
                    <p className="text-sm text-gray-600">Genus</p>
                    <p className="font-semibold">{englishGenus}</p>
                  </div>
                )}
                
                {species.habitat && (
                  <div>
                    <p className="text-sm text-gray-600">Habitat</p>
                    <p className="font-semibold capitalize">{species.habitat.name}</p>
                  </div>
                )}

                {englishFlavorText && (
                  <div>
                    <p className="text-sm text-gray-600">Description</p>
                    <p className="text-sm leading-relaxed">
                      {englishFlavorText.replace(/\f|\n|\r/g, ' ')}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
