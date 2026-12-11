import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import type { Meal } from "../types/recipe"
import { userScopedStorage } from "./userStorage"

interface FavoriteState {
    favorites: Meal[]
    addFavorite: (meal: Meal) => void
    removeFavorite: (id: string) => void
    toggleFavorite: (meal: Meal) => void
    isFavorite: (id: string) => boolean
    clearFavorites: () => void
}

export const useFavoriteStore = create<FavoriteState>()(
    persist(
        (set, get) => ({
            favorites: [],

            addFavorite: (meal) =>
                set((state) => ({
                    favorites: state.favorites.some(
                        (favorite) => favorite.idMeal === meal.idMeal
                    )
                        ? state.favorites
                        : [...state.favorites, meal],
                })),

            removeFavorite: (id) =>
                set((state) => ({
                    favorites: state.favorites.filter(
                        (meal) => meal.idMeal !== id
                    ),
                })),

            toggleFavorite: (meal) => {
                const alreadyFavorite = get().isFavorite(meal.idMeal)

                if (alreadyFavorite) {
                    get().removeFavorite(meal.idMeal)
                } else {
                    get().addFavorite(meal)
                }
            },

            isFavorite: (id) =>
                get().favorites.some((meal) => meal.idMeal === id),

            clearFavorites: () => set({ favorites: [] }),
        }),
        {
            name: "flavormap-favorites",
            storage: createJSONStorage(() => userScopedStorage),
            skipHydration: true,
        }
    )
)