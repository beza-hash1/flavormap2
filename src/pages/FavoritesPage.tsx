import { Link } from 'react-router-dom'

import {
    Heart,
    Search,
    ShoppingBasket,
    Check,
} from 'lucide-react'

import { useFavoriteStore } from '../store/favoriteStore'
import { useGroceryListStore } from '../store/groceryListStore'

import RecipeCard from '../components/recipes/RecipeCard'


function FavoritesPage() {

    const favorites = useFavoriteStore(
        (state) => state.favorites
    )

    const favoriteRecipeIds = useGroceryListStore(
        (state) => state.favoriteRecipeIds
    )

    const addFavoriteRecipe = useGroceryListStore(
        (state) => state.addFavoriteRecipe
    )

    const removeFavoriteRecipe = useGroceryListStore(
        (state) => state.removeFavoriteRecipe
    )


    return (

        <main className="max-w-7xl mx-auto px-6 py-12">

            {/* Page Introduction */}

            <section className="mb-10">

                <p className="text-sm font-semibold tracking-widest text-[#CB5B57] uppercase mb-3">
                    Your personal collection
                </p>

                <div className="flex items-center gap-3 mb-3">

                    <Heart size={28} className="text-[#CB5B57]" />

                    <h1 className="text-3xl md:text-4xl font-bold text-[#252923]">
                        Your Favorites
                    </h1>

                </div>

                <p className="text-gray-600 max-w-xl">
                    All the recipes you love, saved in one place.
                    Come back whenever you're ready to cook.
                </p>

                <p className="text-sm text-gray-500 mt-4">
                    {favorites.length} saved {favorites.length === 1 ? 'recipe' : 'recipes'}
                </p>

            </section>


            {/* Favorites Grid */}

            {favorites.length > 0 ? (

                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                    {favorites.map((recipe) => {

                        const isAdded = favoriteRecipeIds.includes(
                            recipe.idMeal
                        )

                        return (

                            <div key={recipe.idMeal} className="space-y-3">

                                <RecipeCard recipe={recipe} />

                                <button
                                    onClick={() =>
                                        isAdded
                                            ? removeFavoriteRecipe(recipe.idMeal)
                                            : addFavoriteRecipe(recipe.idMeal)
                                    }
                                    className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition ${
                                        isAdded
                                            ? 'bg-[#A8B99A]/20 text-[#252923] border border-[#A8B99A]/40'
                                            : 'bg-[#CB5B57] text-white hover:bg-[#b94d49]'
                                    }`}
                                >

                                    {isAdded ? (
                                        <>
                                            <Check size={18} />
                                            Added to Grocery List
                                        </>
                                    ) : (
                                        <>
                                            <ShoppingBasket size={18} />
                                            Add ingredients
                                        </>
                                    )}

                                </button>

                            </div>

                        )

                    })}

                </section>

            ) : (

                /* Empty State */

                <section className="flex flex-col items-center justify-center text-center py-20 bg-white rounded-2xl border border-gray-100">

                    <div className="bg-[#CB5B57]/10 p-5 rounded-full mb-5">
                        <Heart size={36} className="text-[#CB5B57]" />
                    </div>

                    <h2 className="text-xl font-semibold text-[#252923] mb-2">
                        No favorites yet
                    </h2>

                    <p className="text-gray-500 max-w-sm mb-6">
                        You haven't saved any recipes yet.
                        Explore our collection and save the ones you love.
                    </p>

                    <Link
                        to="/discover"
                        className="inline-flex items-center gap-2 bg-[#CB5B57] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#b94d49] transition"
                    >
                        <Search size={18} />
                        Explore Recipes
                    </Link>

                </section>

            )}

        </main>

    )

}

export default FavoritesPage