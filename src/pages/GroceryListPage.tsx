import { useMemo, useState } from "react"

import {
    ShoppingBasket,
    Check,
    Trash2,
    ShoppingCart,
    Plus,
    Pencil,

} from "lucide-react"

import { useMealPlannerStore } from "../store/mealPlannerStore"
import { useGroceryListStore } from "../store/groceryListStore"
import { useFavoriteStore } from "../store/favoriteStore"


interface GroceryItem {
    id: string
    name: string
    measurements: string[]
    sources: string[]
    manualIds: string[]
}


function GroceryListPage() {

    // Meal Planner
    const plannedMeals = useMealPlannerStore(
        (state) => state.plannedMeals
    )

    // Favorites
    const favorites = useFavoriteStore(
        (state) => state.favorites
    )

    // Grocery List store
    const favoriteRecipeIds = useGroceryListStore(
        (state) => state.favoriteRecipeIds
    )

    const manualItems = useGroceryListStore(
        (state) => state.manualItems
    )

    const checkedItems = useGroceryListStore(
        (state) => state.checkedItems
    )

   

    const removeFavoriteRecipe = useGroceryListStore(
        (state) => state.removeFavoriteRecipe
    )

    const addManualItem = useGroceryListStore(
        (state) => state.addManualItem
    )

    const updateManualItem = useGroceryListStore(
        (state) => state.updateManualItem
    )

    const removeManualItem = useGroceryListStore(
        (state) => state.removeManualItem
    )

    const toggleItem = useGroceryListStore(
        (state) => state.toggleItem
    )

    const clearCheckedItems = useGroceryListStore(
        (state) => state.clearCheckedItems
    )


    // Form state
    const [ingredientName, setIngredientName] = useState("")
    const [measurement, setMeasurement] = useState("")

    const [editingId, setEditingId] = useState<string | null>(null)
    const [editName, setEditName] = useState("")
    const [editMeasurement, setEditMeasurement] = useState("")


    // Recipes selected from Favorites
    const selectedFavoriteRecipes = favorites.filter((recipe) =>
        favoriteRecipeIds.includes(recipe.idMeal)
    )


    // Combine ingredients from all sources
    const groceryItems = useMemo(() => {

        const ingredientsMap = new Map<string, GroceryItem>()


        // Helper function for adding ingredients
        function addIngredient(
            name: string,
            measurement: string,
            source: string,
            manualId?: string
        ) {

            const cleanName = name.trim()

            if (!cleanName) return

            const id = cleanName.toLowerCase()

            const existingItem = ingredientsMap.get(id)

            if (existingItem) {

                if (
                    measurement &&
                    !existingItem.measurements.includes(measurement)
                ) {
                    existingItem.measurements.push(measurement)
                }

                if (!existingItem.sources.includes(source)) {
                    existingItem.sources.push(source)
                }

                if (
                    manualId &&
                    !existingItem.manualIds.includes(manualId)
                ) {
                    existingItem.manualIds.push(manualId)
                }

            } else {

                ingredientsMap.set(id, {
                    id,
                    name: cleanName,
                    measurements: measurement ? [measurement] : [],
                    sources: [source],
                    manualIds: manualId ? [manualId] : [],
                })

            }

        }


        // 1. Ingredients from planned meals
        plannedMeals.forEach(({ recipe }) => {

            for (let i = 1; i <= 20; i++) {

                const ingredient = recipe[`strIngredient${i}`]?.trim()

                const amount = recipe[`strMeasure${i}`]?.trim()

                if (!ingredient) continue

                addIngredient(
                    ingredient,
                    amount ?? "",
                    "Meal Planner"
                )

            }

        })


        // 2. Ingredients from selected favorite recipes
        selectedFavoriteRecipes.forEach((recipe) => {

            for (let i = 1; i <= 20; i++) {

                const ingredient = recipe[`strIngredient${i}`]?.trim()

                const amount = recipe[`strMeasure${i}`]?.trim()

                if (!ingredient) continue

                addIngredient(
                    ingredient,
                    amount ?? "",
                    recipe.strMeal
                )

            }

        })


        // 3. Manually added ingredients
        manualItems.forEach((item) => {

            addIngredient(
                item.name,
                item.measurement,
                "Manual",
                item.id
            )

        })


        return Array.from(ingredientsMap.values()).sort(
            (a, b) => a.name.localeCompare(b.name)
        )

    }, [plannedMeals, selectedFavoriteRecipes, manualItems])


    // Shopping progress
    const totalItems = groceryItems.length

    const purchasedItems = groceryItems.filter(
        (item) => checkedItems.includes(item.id)
    ).length

    const progress = totalItems > 0
        ? Math.round((purchasedItems / totalItems) * 100)
        : 0


    // Add manual ingredient
    function handleAddIngredient(e: React.FormEvent<HTMLFormElement>) {

        e.preventDefault()

        if (!ingredientName.trim()) return

        addManualItem(
            ingredientName.trim(),
            measurement.trim()
        )

        setIngredientName("")
        setMeasurement("")

    }


    // Start editing a manual ingredient
    function startEditing(id: string) {

        const item = manualItems.find((item) => item.id === id)

        if (!item) return

        setEditingId(id)
        setEditName(item.name)
        setEditMeasurement(item.measurement)

    }


    // Save manual ingredient changes
    function handleUpdateIngredient() {

        if (!editingId || !editName.trim()) return

        updateManualItem(
            editingId,
            editName.trim(),
            editMeasurement.trim()
        )

        setEditingId(null)
        setEditName("")
        setEditMeasurement("")

    }


    return (

        <main className="max-w-5xl mx-auto px-6 py-12">

            {/* Page Heading */}

            <section className="mb-10">

                <p className="text-sm font-semibold tracking-widest text-[#CB5B57] uppercase mb-3">
                    Your shopping companion
                </p>

                <div className="flex items-center gap-3 mb-3">

                    <ShoppingBasket
                        size={30}
                        className="text-[#CB5B57]"
                    />

                    <h1 className="text-3xl md:text-4xl font-bold text-[#252923]">
                        Grocery List
                    </h1>

                </div>

                <p className="text-gray-600 max-w-xl">
                    All your ingredients in one place, collected from
                    planned meals, favorite recipes, and your own additions.
                </p>

            </section>


            {/* Shopping Progress */}

            <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm mb-8">

                <div className="flex justify-between items-center mb-3">

                    <div>

                        <h2 className="font-semibold text-[#252923]">
                            Shopping Progress
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            {purchasedItems} of {totalItems} ingredients purchased
                        </p>

                    </div>

                    <span className="text-xl font-bold text-[#CB5B57]">
                        {progress}%
                    </span>

                </div>

                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">

                    <div
                        className="h-full bg-[#CB5B57] rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />

                </div>

            </section>


            {/* Add Manual Ingredient */}

            <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm mb-8">

                <h2 className="font-semibold text-[#252923] mb-4">
                    Add an ingredient
                </h2>

                <form
                    onSubmit={handleAddIngredient}
                    className="flex flex-col sm:flex-row gap-3"
                >

                    <input
                        type="text"
                        value={ingredientName}
                        onChange={(e) => setIngredientName(e.target.value)}
                        placeholder="Ingredient name"
                        className="flex-1 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#CB5B57]"
                    />

                    <input
                        type="text"
                        value={measurement}
                        onChange={(e) => setMeasurement(e.target.value)}
                        placeholder="Quantity (optional)"
                        className="flex-1 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#CB5B57]"
                    />

                    <button
                        type="submit"
                        disabled={!ingredientName.trim()}
                        className="flex items-center justify-center gap-2 bg-[#CB5B57] text-white px-5 py-3 rounded-xl hover:bg-[#b84d49] disabled:opacity-50 transition"
                    >
                        <Plus size={18} />
                        Add
                    </button>

                </form>

            </section>


            {/* Favorite Recipes Selected */}

            <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm mb-8">

                <h2 className="font-semibold text-[#252923] mb-4">
                    Recipes added from Favorites
                </h2>

                {selectedFavoriteRecipes.length === 0 ? (

                    <p className="text-sm text-gray-500">
                        You haven't added any favorite recipes to your grocery list yet.
                    </p>

                ) : (

                    <div className="space-y-3">

                        {selectedFavoriteRecipes.map((recipe) => (

                            <div
                                key={recipe.idMeal}
                                className="flex items-center justify-between gap-3"
                            >

                                <div className="flex items-center gap-3 min-w-0">

                                    <img
                                        src={recipe.strMealThumb}
                                        alt={recipe.strMeal}
                                        className="w-12 h-12 rounded-lg object-cover"
                                    />

                                    <p className="text-sm font-medium text-[#252923] truncate">
                                        {recipe.strMeal}
                                    </p>

                                </div>

                                <button
                                    onClick={() => removeFavoriteRecipe(recipe.idMeal)}
                                    className="text-sm text-red-500 hover:text-red-700 shrink-0"
                                >
                                    Remove
                                </button>

                            </div>

                        ))}

                    </div>

                )}

            </section>


            {/* Grocery Items */}

            <section className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">

                <div className="flex items-center justify-between gap-4 p-5 border-b border-gray-100">

                    <div className="flex items-center gap-2">

                        <ShoppingCart
                            size={20}
                            className="text-[#CB5B57]"
                        />

                        <h2 className="font-semibold text-[#252923]">
                            Ingredients
                        </h2>

                    </div>

                    {purchasedItems > 0 && (

                        <button
                            onClick={clearCheckedItems}
                            className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-500 transition"
                        >
                            <Trash2 size={16} />
                            Clear purchased status
                        </button>

                    )}

                </div>


                {totalItems === 0 ? (

                    <div className="py-16 px-6 text-center">

                        <ShoppingBasket
                            size={42}
                            className="mx-auto text-gray-300 mb-4"
                        />

                        <h3 className="font-semibold text-[#252923] mb-2">
                            Your grocery list is empty
                        </h3>

                        <p className="text-sm text-gray-500 max-w-sm mx-auto">
                            Add recipes to your Meal Planner, select recipes
                            from Favorites, or add ingredients manually.
                        </p>

                    </div>

                ) : (

                    <div className="divide-y divide-gray-100">

                        {groceryItems.map((item) => {

                            const isChecked = checkedItems.includes(item.id)

                            return (

                                <div
                                    key={item.id}
                                    className={`flex items-start gap-4 px-5 py-4 transition ${
                                        isChecked ? "bg-gray-50" : ""
                                    }`}
                                >

                                    <button
                                        onClick={() => toggleItem(item.id)}
                                        aria-label={`Mark ${item.name} as ${
                                            isChecked ? "not purchased" : "purchased"
                                        }`}
                                        aria-pressed={isChecked}
                                        className={`w-6 h-6 shrink-0 rounded-md border flex items-center justify-center transition ${
                                            isChecked
                                                ? "bg-[#CB5B57] border-[#CB5B57] text-white"
                                                : "border-gray-300 hover:border-[#CB5B57]"
                                        }`}
                                    >
                                        {isChecked && <Check size={15} />}

                                    </button>


                                    <div className="flex-1 min-w-0">

                                        {editingId && item.manualIds.includes(editingId) ? (

                                            <div className="space-y-2">

                                                <input
                                                    value={editName}
                                                    onChange={(e) => setEditName(e.target.value)}
                                                    className="w-full border rounded-lg px-3 py-2 text-sm"
                                                    placeholder="Ingredient name"
                                                />

                                                <input
                                                    value={editMeasurement}
                                                    onChange={(e) => setEditMeasurement(e.target.value)}
                                                    className="w-full border rounded-lg px-3 py-2 text-sm"
                                                    placeholder="Quantity"
                                                />

                                                <div className="flex gap-3">

                                                    <button
                                                        onClick={handleUpdateIngredient}
                                                        className="text-sm text-[#CB5B57] font-medium"
                                                    >
                                                        Save
                                                    </button>

                                                    <button
                                                        onClick={() => setEditingId(null)}
                                                        className="text-sm text-gray-500"
                                                    >
                                                        Cancel
                                                    </button>

                                                </div>

                                            </div>

                                        ) : (

                                            <>
                                                <p className={`font-medium ${
                                                    isChecked
                                                        ? "text-gray-400 line-through"
                                                        : "text-[#252923]"
                                                }`}>
                                                    {item.name}
                                                </p>

                                                <p className="text-xs text-gray-500 mt-1">
                                                    {item.measurements.length > 0
                                                        ? item.measurements.join(" + ")
                                                        : "Quantity not specified"}
                                                </p>

                                                <p className="text-xs text-gray-400 mt-1">
                                                    From: {item.sources.join(", ")}
                                                </p>
                                            </>

                                        )}

                                    </div>


                                    <div className="flex items-center gap-2 shrink-0">

                                        {item.manualIds.map((manualId) => (

                                            <button
                                                key={manualId}
                                                onClick={() => startEditing(manualId)}
                                                aria-label={`Edit ${item.name}`}
                                                className="text-gray-400 hover:text-[#CB5B57]"
                                            >
                                                <Pencil size={16} />
                                            </button>

                                        ))}

                                        {item.manualIds.map((manualId) => (

                                            <button
                                                key={manualId}
                                                onClick={() => removeManualItem(manualId)}
                                                aria-label={`Delete manual ${item.name}`}
                                                className="text-gray-400 hover:text-red-500"
                                            >
                                                <Trash2 size={16} />
                                            </button>

                                        ))}

                                    </div>

                                </div>

                            )

                        })}

                    </div>

                )}

            </section>


            {/* Completion Message */}

            {totalItems > 0 && progress === 100 && (

                <div className="mt-6 bg-[#A8B99A]/20 border border-[#A8B99A]/40 rounded-xl p-4 text-center">

                    <p className="font-medium text-[#252923]">
                        You've got everything on your grocery list.
                    </p>

                    <p className="text-sm text-gray-600 mt-1">
                        You're ready to start cooking!
                    </p>

                </div>

            )}

        </main>

    )

}

export default GroceryListPage