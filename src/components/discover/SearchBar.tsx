import { useState, type FormEvent } from 'react'
import { Search } from 'lucide-react'

interface SearchBarProps {
    onSearch: (searchTerm: string) => void
}

function SearchBar({ onSearch }: SearchBarProps) {
    const [query, setQuery] = useState('')

    function handleSearch(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()

        const searchTerm = query.trim()

        if (!searchTerm) return

        onSearch(searchTerm)
    }

    return (
        <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto"
        >
            <div className="flex flex-1 items-center bg-white rounded-full gap-3 px-5 py-3 border border-gray-200 shadow-sm">

                <Search size={20} className="text-[#CB5B57] shrink-0" />

                <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search recipes, ingredients..."
                    className="flex-1 min-w-0 bg-transparent outline-none text-[#252923] placeholder:text-gray-400"
                />

            </div>

            <button
                type="submit"
                className="bg-[#CB5B57] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#b84d49] transition-colors"
            >
                Search
            </button>
        </form>
    )
}

export default SearchBar