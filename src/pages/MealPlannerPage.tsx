import { useState } from "react"
import type { FormEvent } from "react"

import {
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    Plus,
    Search,
    Trash2,
    X,
} from "lucide-react"

import type { Meal } from "../types/recipe"

import {
    useMealPlannerStore,
    type MealType,
} from "../store/mealPlannerStore"

import { searchRecipes } from "../services/recipeService"


interface SelectedSlot {
    date: string
    mealType: MealType
}


// Format dates as YYYY-MM-DD
function formatDate(date: Date): string {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")

    return `${year}-${month}-${day}`
}


// Generate seven days starting from a given date
function getWeekDays(startDate: Date): Date[] {
    return Array.from({ length: 7 }, (_, index) => {
        const date = new Date(startDate)

        date.setDate(date.getDate() + index)

        return date
    })
}


function MealPlannerPage() {

    // Zustand store
    const plannedMeals = useMealPlannerStore(
        (state) => state.plannedMeals
    )

    const addMeal = useMealPlannerStore(
        (state) => state.addMeal
    )

    const removeMeal = useMealPlannerStore(
        (state) => state.removeMeal
    )


    // Current date and calendar
    const [currentWeek, setCurrentWeek] = useState(
        () => new Date()
    )

    const [selectedSlot, setSelectedSlot] =
        useState<SelectedSlot | null>(null)


    // Recipe search states
    const [searchTerm, setSearchTerm] = useState("")
    const [searchResults, setSearchResults] = useState<Meal[]>([])
    const [isSearching, setIsSearching] = useState(false)
    const [error, setError] = useState("")


    // Calendar data
    const weekDays = getWeekDays(currentWeek)

    const today = formatDate(new Date())

    const mealTypes: MealType[] = [
        "Breakfast",
        "Lunch",
        "Dinner",
    ]


    // Navigate between weeks
    function changeWeek(direction: number) {

        setCurrentWeek((previousWeek) => {

            const nextWeek = new Date(previousWeek)

            nextWeek.setDate(
                nextWeek.getDate() + direction * 7
            )

            // Prevent navigating into the past
            if (formatDate(nextWeek) < today) {
                return previousWeek
            }

            return nextWeek
        })
    }


    // Search recipes
    async function handleSearch(e: FormEvent<HTMLFormElement>) {

        e.preventDefault()

        if (!searchTerm.trim()) return

        try {

            setIsSearching(true)
            setError("")

            const results = await searchRecipes(searchTerm)

            setSearchResults(results)

        } catch {

            setError("Could not find recipes. Please try again.")

            setSearchResults([])

        } finally {

            setIsSearching(false)

        }
    }


    // Add a recipe to the selected meal slot
    function handleAddMeal(recipe: Meal) {

        if (!selectedSlot) return

        // Extra protection against past dates
        if (selectedSlot.date < today) return

        addMeal(
            selectedSlot.date,
            selectedSlot.mealType,
            recipe
        )

        setSelectedSlot(null)
        setSearchTerm("")
        setSearchResults([])
        setError("")
    }


    // Find a planned recipe
    function findPlannedMeal(
        date: string,
        mealType: MealType
    ): Meal | undefined {

        return plannedMeals.find(
            (meal) =>
                meal.date === date &&
                meal.mealType === mealType
        )?.recipe
    }


    // Week heading
    const firstDay = weekDays[0]
    const lastDay = weekDays[6]

    const weekLabel =
        firstDay && lastDay
            ? `${firstDay.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
            })} - ${lastDay.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
            })}`
            : ""


    // Check if previous-week navigation should be disabled
    const isPreviousWeekDisabled =
        formatDate(currentWeek) <= today


    return (

        <main className="max-w-7xl mx-auto px-6 py-12">


            {/* Page Introduction */}

            <section className="mb-10">

                <p className="text-sm font-semibold tracking-widest text-[#CB5B57] uppercase mb-3">
                    Plan ahead, eat better
                </p>

                <div className="flex items-center gap-3 mb-3">

                    <CalendarDays
                        size={30}
                        className="text-[#CB5B57]"
                    />

                    <h1 className="text-3xl md:text-4xl font-bold text-[#252923]">
                        Meal Planner
                    </h1>

                </div>

                <p className="text-gray-600 max-w-xl">
                    Organize your meals, plan your week and
                    make cooking easier.
                </p>

            </section>


            {/* Week Navigation */}

            <section className="flex flex-wrap items-center justify-between gap-4 mb-8">

                <h2 className="text-xl font-semibold text-[#252923]">
                    Your Meal Plan
                </h2>

                <div className="flex items-center gap-3">

                    <button
                        onClick={() => changeWeek(-1)}
                        disabled={isPreviousWeekDisabled}
                        aria-label="Previous week"
                        className="p-2 rounded-lg border border-gray-200 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    <span className="font-medium text-[#252923]">
                        {weekLabel}
                    </span>

                    <button
                        onClick={() => changeWeek(1)}
                        aria-label="Next week"
                        className="p-2 rounded-lg border border-gray-200 hover:bg-gray-100"
                    >
                        <ChevronRight size={20} />
                    </button>

                </div>

            </section>


            {/* Weekly Calendar */}

            <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                {weekDays.map((date) => {

                    const dateString = formatDate(date)

                    const isPastDate = dateString < today

                    const isToday = dateString === today

                    return (

                        <article
                            key={dateString}
                            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"
                        >


                            {/* Day Heading */}

                            <div className="mb-5 pb-4 border-b border-gray-100">

                                <div className="flex items-center justify-between">

                                    <h3 className="text-lg font-bold text-[#252923]">
                                        {date.toLocaleDateString("en-US", {
                                            weekday: "long",
                                        })}
                                    </h3>

                                    {isToday && (
                                        <span className="text-xs font-semibold text-[#CB5B57] bg-[#CB5B57]/10 px-3 py-1 rounded-full">
                                            Today
                                        </span>
                                    )}

                                </div>

                                <p className="text-sm text-gray-500">
                                    {date.toLocaleDateString("en-US", {
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </p>

                            </div>


                            {/* Meal Slots */}

                            <div className="space-y-4">

                                {mealTypes.map((mealType) => {

                                    const recipe = findPlannedMeal(
                                        dateString,
                                        mealType
                                    )

                                    return (

                                        <div
                                            key={mealType}
                                            className={`border rounded-xl p-3 ${
                                                isPastDate
                                                    ? "border-gray-100 bg-gray-50"
                                                    : "border-gray-100"
                                            }`}
                                        >


                                            {/* Meal Heading */}

                                            <div className="flex items-center justify-between mb-3">

                                                <span className="text-sm font-semibold text-[#252923]">
                                                    {mealType}
                                                </span>

                                                {recipe && !isPastDate && (

                                                    <button
                                                        onClick={() =>
                                                            removeMeal(
                                                                dateString,
                                                                mealType
                                                            )
                                                        }
                                                        className="text-gray-400 hover:text-red-500"
                                                        aria-label={`Remove ${mealType}`}
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>

                                                )}

                                            </div>


                                            {/* Planned Recipe */}

                                            {recipe ? (

                                                <div className="flex items-center gap-3">

                                                    <img
                                                        src={recipe.strMealThumb}
                                                        alt={recipe.strMeal}
                                                        className="w-16 h-16 rounded-lg object-cover"
                                                    />

                                                    <div className="min-w-0">

                                                        <p className="text-sm font-medium text-[#252923] line-clamp-2">
                                                            {recipe.strMeal}
                                                        </p>

                                                        <p className="text-xs text-gray-500 mt-1">
                                                            {recipe.strArea || "International"}
                                                        </p>

                                                    </div>

                                                </div>

                                            ) : (

                                                <button
                                                    disabled={isPastDate}
                                                    onClick={() =>
                                                        setSelectedSlot({
                                                            date: dateString,
                                                            mealType,
                                                        })
                                                    }
                                                    className={`w-full flex items-center justify-center gap-2 py-3 border border-dashed rounded-lg text-sm transition ${
                                                        isPastDate
                                                            ? "border-gray-200 text-gray-300 cursor-not-allowed"
                                                            : "border-gray-300 text-gray-500 hover:border-[#CB5B57] hover:text-[#CB5B57]"
                                                    }`}
                                                >
                                                    <Plus size={16} />

                                                    {isPastDate
                                                        ? "Past date"
                                                        : "Add a recipe"}

                                                </button>

                                            )}

                                        </div>

                                    )

                                })}

                            </div>

                        </article>

                    )

                })}

            </section>


            {/* Recipe Search Modal */}

            {selectedSlot && (

                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

                    <div className="bg-white w-full max-w-xl rounded-2xl p-6 max-h-[85vh] overflow-y-auto">


                        {/* Modal Heading */}

                        <div className="flex items-center justify-between mb-6">

                            <div>

                                <h2 className="text-xl font-bold text-[#252923]">
                                    Add a Recipe
                                </h2>

                                <p className="text-sm text-gray-500 mt-1">
                                    {selectedSlot.mealType} · {selectedSlot.date}
                                </p>

                            </div>

                            <button
                                onClick={() => {
                                    setSelectedSlot(null)
                                    setSearchResults([])
                                    setSearchTerm("")
                                    setError("")
                                }}
                                className="p-2 rounded-lg hover:bg-gray-100"
                                aria-label="Close search"
                            >
                                <X size={20} />
                            </button>

                        </div>


                        {/* Search Form */}

                        <form
                            onSubmit={handleSearch}
                            className="flex gap-2 mb-6"
                        >

                            <div className="relative flex-1">

                                <Search
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
                                    placeholder="Search for recipes..."
                                    className="w-full border border-gray-200 rounded-xl py-3 pl-10 pr-3 outline-none focus:ring-2 focus:ring-[#CB5B57]"
                                />

                            </div>

                            <button
                                type="submit"
                                disabled={isSearching}
                                className="bg-[#CB5B57] text-white px-5 rounded-xl font-medium disabled:opacity-50"
                            >
                                {isSearching ? "..." : "Search"}
                            </button>

                        </form>


                        {/* Error Message */}

                        {error && (
                            <p className="text-sm text-red-500 mb-4">
                                {error}
                            </p>
                        )}


                        {/* Search Results */}

                        <div className="space-y-3">

                            {searchResults.map((recipe) => (

                                <div
                                    key={recipe.idMeal}
                                    className="flex items-center gap-3 border border-gray-100 rounded-xl p-3"
                                >

                                    <img
                                        src={recipe.strMealThumb}
                                        alt={recipe.strMeal}
                                        className="w-16 h-16 rounded-lg object-cover"
                                    />

                                    <div className="flex-1 min-w-0">

                                        <p className="font-medium text-sm text-[#252923] line-clamp-2">
                                            {recipe.strMeal}
                                        </p>

                                        <p className="text-xs text-gray-500 mt-1">
                                            {recipe.strArea || "International"}
                                        </p>

                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => handleAddMeal(recipe)}
                                        className="bg-[#CB5B57] text-white p-2 rounded-lg hover:bg-[#b94d49]"
                                        aria-label={`Add ${recipe.strMeal}`}
                                    >
                                        <Plus size={18} />
                                    </button>

                                </div>

                            ))}

                        </div>


                        {/* Empty Search State */}

                        {!isSearching &&
                            searchResults.length === 0 &&
                            !error && (

                                <p className="text-center text-sm text-gray-500 py-8">
                                    Search for a recipe to add it to your plan.
                                </p>

                            )}

                    </div>

                </div>

            )}

        </main>

    )
}

export default MealPlannerPage