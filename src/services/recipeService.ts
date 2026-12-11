import type { Meal,Category } from '../types/recipe'

export async function searchRecipes(searchTerm: string): Promise<Meal[]> {
    const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchTerm)}`
    )

    if (!response.ok) {
        throw new Error('Failed to fetch recipes')
    }

    const data = await response.json()

    return data.meals ?? []
}


export async function getRandomRecipes(count: number): Promise<Meal[]> {
    const requests = Array.from({ length: count }, () =>
        fetch('https://www.themealdb.com/api/json/v1/1/random.php')
    )

    const responses = await Promise.all(requests)

    if (responses.some((response) => !response.ok)) {
        throw new Error('Failed to fetch featured recipes')
    }

    const data = await Promise.all(
        responses.map((response) => response.json())
    )

    return data.map((item) => item.meals?.[0]).filter(Boolean)
}


export async function getRecipeById(id: string): Promise<Meal | null> {
    const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    )

    if (!response.ok) {
        throw new Error('Failed to fetch recipe details')
    }

    const data = await response.json()

    return data.meals?.[0] ?? null
}
export async function getCategories(): Promise<Category[]> {
  const response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php"
  )

  if (!response.ok) {
    throw new Error("Failed to fetch categories")
  }

  const data: { categories: Category[] } = await response.json()

  return data.categories
}
export async function getMealsByCategory(
  category: string
): Promise<Meal[]> {
    const url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`
    const response = await fetch(url)

if (!response.ok) {
  throw new Error("Failed to fetch recipes")
}
const data: { meals: Meal[] | null } = await response.json()

return data.meals ?? []
}