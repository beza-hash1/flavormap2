import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

import { getRecipeById } from '../services/recipeService'
import type { Meal } from '../types/recipe'

function RecipeDetailsPage() {
    const { id } = useParams()

    const [recipe, setRecipe] = useState<Meal | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        async function loadRecipe() {
            if (!id) return

            try {
                const result = await getRecipeById(id)
                setRecipe(result)
            } catch (error) {
                console.error('Failed to load recipe:', error)
            } finally {
                setIsLoading(false)
            }
        }

        loadRecipe()
    }, [id])

    if (isLoading) {
        return <p className="p-10">Loading recipe...</p>
    }

    if (!recipe) {
        return <p className="p-10">Recipe not found.</p>
    }

    const ingredients = Array.from({ length: 20 }, (_, index) => {
        const number = index + 1

        return {
            ingredient: recipe[`strIngredient${number}`]?.trim(),
            measure: recipe[`strMeasure${number}`]?.trim()
        }
    }).filter((item) => item.ingredient)

    return (
        <main className="max-w-7xl mx-auto px-6 py-12">

            <Link
                to="/discover"
                className="text-[#CB5B57] font-semibold"
            >
                ← Back to Discover
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-8">

                <img
                    src={recipe.strMealThumb}
                    alt={recipe.strMeal}
                    className="w-full rounded-2xl object-cover"
                />

                <div>

                    <p className="text-[#CB5B57] font-semibold uppercase text-sm">
                        {recipe.strArea} · {recipe.strCategory}
                    </p>

                    <h1 className="text-4xl font-bold text-[#252923] mt-3 mb-6">
                        {recipe.strMeal}
                    </h1>

                    <h2 className="text-2xl font-bold mb-4">
                        Ingredients
                    </h2>

                    <ul className="space-y-3">
                        {ingredients.map((item, index) => (
                            <li key={index} className="text-gray-600">
                                {item.measure} {item.ingredient}
                            </li>
                        ))}
                    </ul>

                </div>

            </div>

            <section className="mt-12">

                <h2 className="text-2xl font-bold mb-5">
                    Cooking Instructions
                </h2>

                <p className="text-gray-600 leading-8 whitespace-pre-line">
                    {recipe.strInstructions}
                </p>

            </section>

        </main>
    )
}

export default RecipeDetailsPage