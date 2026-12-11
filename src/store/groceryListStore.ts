import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import { userScopedStorage } from "./userStorage"

// Manually added grocery item
export interface ManualGroceryItem {
    id: string
    name: string
    measurement: string
}

// Grocery List state
interface GroceryListState {
    favoriteRecipeIds: string[]
    manualItems: ManualGroceryItem[]
    checkedItems: string[]

    addFavoriteRecipe: (recipeId: string) => void
    removeFavoriteRecipe: (recipeId: string) => void

    addManualItem: (name: string, measurement: string) => void
    updateManualItem: (id: string, name: string, measurement: string) => void
    removeManualItem: (id: string) => void

    toggleItem: (ingredientId: string) => void
    clearCheckedItems: () => void
}

export const useGroceryListStore = create<GroceryListState>()(
    persist(
        (set) => ({
            favoriteRecipeIds: [],
            manualItems: [],
            checkedItems: [],

            addFavoriteRecipe: (recipeId) =>
                set((state) => ({
                    favoriteRecipeIds: state.favoriteRecipeIds.includes(recipeId)
                        ? state.favoriteRecipeIds
                        : [...state.favoriteRecipeIds, recipeId],
                })),

            removeFavoriteRecipe: (recipeId) =>
                set((state) => ({
                    favoriteRecipeIds: state.favoriteRecipeIds.filter(
                        (id) => id !== recipeId
                    ),
                })),

            addManualItem: (name, measurement) =>
                set((state) => ({
                    manualItems: [
                        ...state.manualItems,
                        {
                            id: crypto.randomUUID(),
                            name,
                            measurement,
                        },
                    ],
                })),

            updateManualItem: (id, name, measurement) =>
                set((state) => ({
                    manualItems: state.manualItems.map((item) =>
                        item.id === id
                            ? { ...item, name, measurement }
                            : item
                    ),
                })),

            removeManualItem: (id) =>
                set((state) => ({
                    manualItems: state.manualItems.filter(
                        (item) => item.id !== id
                    ),
                })),

            toggleItem: (ingredientId) =>
                set((state) => ({
                    checkedItems: state.checkedItems.includes(ingredientId)
                        ? state.checkedItems.filter(
                            (id) => id !== ingredientId
                        )
                        : [...state.checkedItems, ingredientId],
                })),

            clearCheckedItems: () =>
                set({ checkedItems: [] }),
        }),
        {
            name: "flavormap-grocery-list",
            storage: createJSONStorage(() => userScopedStorage),
            skipHydration: true,
        }
    )
)