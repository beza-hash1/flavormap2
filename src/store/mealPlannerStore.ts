import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import type { Meal } from "../types/recipe"
import { userScopedStorage } from "./userStorage"

export type MealType = "Breakfast" | "Lunch" | "Dinner"

export interface PlannedMeal {
    date: string
    mealType: MealType
    recipe: Meal
}

interface MealPlannerState {
    plannedMeals: PlannedMeal[]
    addMeal: (date: string, mealType: MealType, recipe: Meal) => void
    removeMeal: (date: string, mealType: MealType) => void
    getMeal: (date: string, mealType: MealType) => Meal | undefined
    clearWeek: (startDate: string, endDate: string) => void
}

export const useMealPlannerStore = create<MealPlannerState>()(
    persist(
        (set, get) => ({
            plannedMeals: [],

            addMeal: (date, mealType, recipe) =>
                set((state) => ({
                    plannedMeals: [
                        ...state.plannedMeals.filter(
                            (meal) =>
                                !(meal.date === date && meal.mealType === mealType)
                        ),
                        { date, mealType, recipe },
                    ],
                })),

            removeMeal: (date, mealType) =>
                set((state) => ({
                    plannedMeals: state.plannedMeals.filter(
                        (meal) =>
                            !(meal.date === date && meal.mealType === mealType)
                    ),
                })),

            getMeal: (date, mealType) =>
                get().plannedMeals.find(
                    (meal) => meal.date === date && meal.mealType === mealType
                )?.recipe,

            clearWeek: (startDate, endDate) =>
                set((state) => ({
                    plannedMeals: state.plannedMeals.filter(
                        (meal) =>
                            meal.date < startDate || meal.date > endDate
                    ),
                })),
        }),
        {
            name: "flavormap-meal-plan",
            storage: createJSONStorage(() => userScopedStorage),
            skipHydration: true,
        }
    )
)