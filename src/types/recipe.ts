export interface Meal {
    idMeal: string
    strMeal: string
    strMealThumb: string
    strCategory: string | null
    strArea: string | null
    strInstructions?: string | null

    [key: string]: string | null | undefined
}
export interface Category {
  idCategory: string
  strCategory: string
  strCategoryThumb: string
  strCategoryDescription: string
}