import { useEffect, useState } from 'react'

import SearchBar from '../components/discover/SearchBar'
import PopularRecipes from '../components/discover/PopularRecipes'
import RecipeCard from '../components/recipes/RecipeCard'

import {
    searchRecipes,
    getRandomRecipes
} from '../services/recipeService'

import type { Meal } from '../types/recipe'

function DiscoverPage() {
    const [recipes, setRecipes] = useState<Meal[]>([])
    const [featuredRecipes, setFeaturedRecipes] = useState<Meal[]>([])

    const [hasSearched, setHasSearched] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    // Load featured recipes when Discover opens
    useEffect(() => {
        async function loadFeaturedRecipes() {
            try {
                const results = await getRandomRecipes(6)
                setFeaturedRecipes(results)
            } catch (error) {
                console.error('Failed to load featured recipes:', error)
            }
        }

        loadFeaturedRecipes()
    }, [])

    // Search for recipes
    async function handleSearch(searchTerm: string) {
        setIsLoading(true)
        setError('')
        setHasSearched(true)

        try {
            const results = await searchRecipes(searchTerm)
            setRecipes(results)
        } catch (error) {
            console.error(error)
            setError('Something went wrong. Please try again.')
            setRecipes([])
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <main className="bg-[#FAF8F2] min-h-screen">

            {/* Discover heading and search */}
            <section className="max-w-7xl mx-auto px-6 pt-14 pb-10">

                <div className="text-center mb-8">

                    <p className="text-sm font-semibold tracking-widest text-[#CB5B57] uppercase mb-3">
                        EXPLORE YOUR NEXT MEAL
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold text-[#252923]">
                        Discover Recipes
                    </h1>

                    <p className="text-gray-500 mt-3">
                        Search, explore, and find recipes that match your taste.
                    </p>

                </div>

                <SearchBar onSearch={handleSearch} />

            </section>

            {/* Search results */}
            {hasSearched && (
                <section className="max-w-7xl mx-auto px-6 py-8">

                    <h2 className="text-2xl font-bold text-[#252923] mb-6">
                        Search Results
                    </h2>

                    {isLoading && (
                        <p className="text-gray-500">
                            Finding delicious recipes...
                        </p>
                    )}

                    {error && (
                        <p className="text-red-500">
                            {error}
                        </p>
                    )}

                    {!isLoading && !error && recipes.length === 0 && (
                        <p className="text-gray-500">
                            No recipes found. Try another search.
                        </p>
                    )}

                    {!isLoading && recipes.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                            {recipes.map((recipe) => (
                                <RecipeCard
                                    key={recipe.idMeal}
                                    recipe={recipe}
                                />
                            ))}

                        </div>
                    )}

                </section>
            )}

            {/* Featured recipes */}
            {!hasSearched && (
                <PopularRecipes recipes={featuredRecipes} />
            )}

        </main>
    )
}

export default DiscoverPage