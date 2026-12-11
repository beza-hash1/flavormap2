import type { Meal } from '../../types/recipe'
import RecipeCard from '../recipes/RecipeCard'

interface PopularRecipesProps {
    recipes: Meal[]
}

function PopularRecipes({ recipes }: PopularRecipesProps) {
    return (
        <section className="max-w-7xl mx-auto px-6 py-12">

            <div className="mb-8">
                <p className="text-sm font-semibold text-[#CB5B57] uppercase tracking-widest mb-2">
                    GET INSPIRED
                </p>

                <h2 className="text-3xl font-bold text-[#252923]">
                    Featured Recipes
                </h2>

                <p className="text-gray-500 mt-2">
                    Discover something delicious for your next meal.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                {recipes.map((recipe) => (
                    <RecipeCard
                        key={recipe.idMeal}
                        recipe={recipe}
                    />
                ))}

            </div>

        </section>
    )
}

export default PopularRecipes