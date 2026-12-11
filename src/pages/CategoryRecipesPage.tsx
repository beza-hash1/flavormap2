import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getMealsByCategory } from "../services/recipeService"
import type { Meal } from "../types/recipe"
import RecipeCard from "../components/recipes/RecipeCard"
function CategoryRecipesPage() {
  const { categoryName } = useParams<{ categoryName: string }>()

  const [recipes, setRecipes] = useState<Meal[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
  async function fetchRecipes() {
    if (!categoryName) return

    try {
      setIsLoading(true)
      setError(null)

      const data = await getMealsByCategory(categoryName)
      setRecipes(data)
    } catch {
      setError("Could not load recipes.")
    } finally {
      setIsLoading(false)
    }
  }

  fetchRecipes()
}, [categoryName])
if (isLoading) {
  return <p className="text-center py-12">Loading recipes...</p>
}

if (error) {
  return <p className="text-center py-12 text-red-500">{error}</p>
}
return (
  <main className="max-w-7xl mx-auto px-6 py-12">
    <h1 className="text-3xl font-bold text-[#252923] mb-3">
      {categoryName} Recipes
    </h1>

    <p className="text-gray-600 mb-8">
      Explore delicious recipes from our {categoryName} collection.
    </p>

    {recipes.length === 0 ? (
      <p>No recipes found in this category.</p>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.idMeal} recipe={recipe} />
        ))}
      </div>
    )}
  </main>
)}
export default CategoryRecipesPage