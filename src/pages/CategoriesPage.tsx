import { useEffect, useState } from "react"
import { getCategories } from "../services/recipeService"
import type { Category } from "../types/recipe"
import { Link } from "react-router-dom"
import { Search } from "lucide-react"

function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    async function fetchCategories() {
      try {
        const data = await getCategories()
        setCategories(data)
      } catch {
        setError("Could not load categories.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchCategories()
  }, [])

  const filteredCategories = categories.filter((category) =>
    category.strCategory.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const featuredCategories = filteredCategories.slice(0, 4)
  const remainingCategories = filteredCategories.slice(4)

  if (isLoading) {
    return <p className="text-center py-12">Loading categories...</p>
  }

  if (error) {
    return <p className="text-center py-12 text-red-500">{error}</p>
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      {/* Page Introduction */}
      <section className="mb-10">
        <p className="text-sm font-semibold tracking-widest text-[#CB5B57] uppercase mb-3">
          Explore your options
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-[#252923] mb-3">
          Find Your Next Favorite
        </h1>

        <p className="text-gray-600 max-w-xl">
          Explore different food categories and discover recipes that match
          your cravings.
        </p>
      </section>

      {/* Search Bar */}
      <div className="relative max-w-xl mb-12">
        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search categories..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#CB5B57] focus:border-transparent"
        />
      </div>

      {/* Featured Categories */}
      {featuredCategories.length > 0 && (
        <section className="mb-14">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-[#252923]">
              {searchTerm ? "Search Results" : "Featured Categories"}
            </h2>

            <span className="text-sm text-gray-500">
              {filteredCategories.length} categories
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCategories.map((category) => (
              <Link
                key={category.idCategory}
                to={`/categories/${encodeURIComponent(category.strCategory)}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300"
              >
                <div className="overflow-hidden">
                  <img
                    src={category.strCategoryThumb}
                    alt={category.strCategory}
                    className="w-full h-52 object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-semibold text-[#252923]">
                    {category.strCategory}
                  </h3>

                  <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                    {category.strCategoryDescription}
                  </p>

                  <span className="inline-block text-sm font-medium text-[#CB5B57] mt-4">
                    Explore recipes →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Remaining Categories */}
      {!searchTerm && remainingCategories.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-[#252923] mb-6">
            Explore All Categories
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {remainingCategories.map((category) => (
              <Link
                key={category.idCategory}
                to={`/categories/${encodeURIComponent(category.strCategory)}`}
                className="flex items-center gap-3 p-4 bg-white border border-gray-100 rounded-xl hover:border-[#CB5B57] hover:shadow-sm transition"
              >
                <img
                  src={category.strCategoryThumb}
                  alt=""
                  className="w-14 h-14 rounded-lg object-cover"
                />

                <span className="font-medium text-[#252923]">
                  {category.strCategory}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* No Results */}
      {filteredCategories.length === 0 && (
        <div className="text-center py-16">
          <h2 className="text-xl font-semibold text-[#252923]">
            No categories found
          </h2>

          <p className="text-gray-500 mt-2">
            Try searching for another food category.
          </p>
        </div>
      )}
    </main>
  )
}

export default CategoriesPage