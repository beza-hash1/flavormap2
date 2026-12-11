import { Link } from 'react-router-dom'
import { ArrowUpRight, Heart } from 'lucide-react'
import type { Meal } from '../../types/recipe'
import { useFavoriteStore } from '../../store/favoriteStore'

interface RecipeCardProps {
    recipe: Meal
}

function RecipeCard({ recipe }: RecipeCardProps) {
    const isFavorite = useFavoriteStore((state) =>
        state.isFavorite(recipe.idMeal)
    )

    const toggleFavorite = useFavoriteStore(
        (state) => state.toggleFavorite
    )

    return (
        <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group">

            <div className="relative">

                <Link to={`/recipes/${recipe.idMeal}`}>
                    <div className="overflow-hidden">
                        <img
                            src={recipe.strMealThumb}
                            alt={recipe.strMeal}
                            className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                    </div>
                </Link>

                <button
                    type="button"
                    onClick={() => toggleFavorite(recipe)}
                    aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    aria-pressed={isFavorite}
                    className="absolute top-3 right-3 bg-white rounded-full p-2.5 shadow-md hover:scale-110 transition-transform"
                >
                    <Heart
                        size={20}
                        className={isFavorite ? 'fill-[#CB5B57] text-[#CB5B57]' : 'text-gray-500'}
                    />
                </button>

            </div>

            <Link to={`/recipes/${recipe.idMeal}`}>
                <div className="p-5">

                    <div className="flex items-center justify-between mb-3">

                        <span className="text-xs font-semibold text-[#CB5B57] uppercase tracking-wide">
                            {recipe.strCategory || 'Recipe'}
                        </span>

                        <ArrowUpRight size={18} className="text-gray-400" />

                    </div>

                    <h3 className="text-lg font-semibold text-[#252923] mb-2">
                        {recipe.strMeal}
                    </h3>

                    <p className="text-sm text-gray-500">
                        {recipe.strArea || 'International'}
                    </p>

                    <span className="inline-block mt-4 text-sm font-semibold text-[#CB5B57]">
                        View Recipe →
                    </span>

                </div>
            </Link>

        </article>
    )
}

export default RecipeCard