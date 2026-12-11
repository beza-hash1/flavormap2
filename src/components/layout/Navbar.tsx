import { useEffect, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

import {
    ShoppingBasket,
    CalendarDays,
    Heart,
    Compass,
    Utensils,
    Home,
    User,
    ChevronDown,
    LogOut,
    
} from "lucide-react"

import logo from "../../assets/logo.png"
import { useAuth } from "../../context/AuthContext"


function Navbar() {

    const { user, profile, loading, signOut } = useAuth()

    const navigate = useNavigate()

    const [menuOpen, setMenuOpen] = useState(false)

    const menuRef = useRef<HTMLDivElement>(null)


    // Close dropdown when clicking outside
    useEffect(() => {

        function handleClickOutside(event: MouseEvent) {

            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                setMenuOpen(false)
            }

        }

        document.addEventListener("mousedown", handleClickOutside)

        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }

    }, [])


    // Sign out
    async function handleSignOut() {

        const { error } = await signOut()

        if (error) {
            console.error("Sign out error:", error)
            return
        }

        setMenuOpen(false)
        navigate("/login")

    }


    // Determine profile information
    const displayName =
        profile?.display_name ||
        user?.user_metadata?.display_name ||
        user?.email?.split("@")[0] ||
        "User"

    const initial = displayName.charAt(0).toUpperCase()

    const avatarUrl = profile?.avatar_url


    return (

        <header className="relative z-50 border-b border-[#CB5B57]/10 bg-[#FAF8F2]">

            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

                {/* Logo */}
                <Link to="/">
                    <img
                        src={logo}
                        className="h-15 w-35 object-contain"
                        alt="FlavorMap"
                    />
                </Link>


                {/* Navigation Links */}
                <div className="flex items-center gap-6 text-sm text-[#252923]">

                    <Link
                        to="/"
                        className="flex items-center gap-2 transition-colors hover:text-[#CB5B57]"
                    >
                        <Home size={17} />
                        Home
                    </Link>


                    <Link
                        to="/discover"
                        className="flex items-center gap-2 transition-colors hover:text-[#CB5B57]"
                    >
                        <Compass size={17} />
                        Discover
                    </Link>


                    <Link
                        to="/categories"
                        className="flex items-center gap-2 transition-colors hover:text-[#CB5B57]"
                    >
                        <Utensils size={17} />
                        Categories
                    </Link>


                    <Link
                        to="/meal-planner"
                        className="flex items-center gap-2 transition-colors hover:text-[#CB5B57]"
                    >
                        <CalendarDays size={17} />
                        Meal Planner
                    </Link>


                    <Link
                        to="/grocery-list"
                        className="flex items-center gap-2 transition-colors hover:text-[#CB5B57]"
                    >
                        <ShoppingBasket size={17} />
                        Grocery List
                    </Link>


                    <Link
                        to="/favorites"
                        className="flex items-center gap-2 transition-colors hover:text-[#CB5B57]"
                    >
                        <Heart size={17} />
                        Favorites
                    </Link>


                    {/* Authentication Section */}

                    {!loading && !user && (

                        <div className="flex items-center gap-3">

                            <Link
                                to="/login"
                                className="rounded-full px-4 py-2 font-medium text-[#252923] transition-colors hover:text-[#CB5B57]"
                            >
                                Sign In
                            </Link>

                            <Link
                                to="/signup"
                                className="rounded-full bg-[#CB5B57] px-5 py-2 font-medium text-white transition-colors hover:bg-[#b84e4a]"
                            >
                                Sign Up
                            </Link>

                        </div>

                    )}


                    {/* Authenticated User */}

                    {!loading && user && (

                        <div className="relative" ref={menuRef}>

                            <button
                                onClick={() => setMenuOpen(!menuOpen)}
                                className="flex items-center gap-2 rounded-full border border-[#CB5B57]/20 bg-white py-1.5 pl-1.5 pr-3 transition hover:border-[#CB5B57]"
                                aria-expanded={menuOpen}
                                aria-label="Open account menu"
                            >

                                {/* Avatar */}

                                <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#F5E5E2]">

                                    {avatarUrl ? (

                                        <img
                                            src={avatarUrl}
                                            alt="Profile"
                                            className="h-full w-full object-cover"
                                        />

                                    ) : (

                                        <span className="font-semibold text-[#CB5B57]">
                                            {initial}
                                        </span>

                                    )}

                                </div>


                                <span className="max-w-24 truncate font-medium text-[#252923]">
                                    {displayName}
                                </span>

                                <ChevronDown
                                    size={16}
                                    className={`text-gray-500 transition-transform ${
                                        menuOpen ? "rotate-180" : ""
                                    }`}
                                />

                            </button>


                            {/* Dropdown Menu */}

                            {menuOpen && (

                                <div className="absolute right-0 mt-3 w-60 overflow-hidden rounded-xl border border-gray-100 bg-white py-2 shadow-lg">

                                    <div className="border-b border-gray-100 px-4 py-3">

                                        <p className="font-semibold text-[#252923]">
                                            {displayName}
                                        </p>

                                        <p className="mt-1 truncate text-xs text-gray-500">
                                            {user.email}
                                        </p>

                                    </div>


                                    <Link
                                        to="/profile"
                                        onClick={() => setMenuOpen(false)}
                                        className="flex items-center gap-3 px-4 py-3 text-sm text-[#252923] transition hover:bg-[#FAF8F2] hover:text-[#CB5B57]"
                                    >
                                        <User size={17} />
                                        My Profile
                                    </Link>


                                    <Link
                                        to="/favorites"
                                        onClick={() => setMenuOpen(false)}
                                        className="flex items-center gap-3 px-4 py-3 text-sm text-[#252923] transition hover:bg-[#FAF8F2] hover:text-[#CB5B57]"
                                    >
                                        <Heart size={17} />
                                        My Favorites
                                    </Link>


                                    <Link
                                        to="/meal-planner"
                                        onClick={() => setMenuOpen(false)}
                                        className="flex items-center gap-3 px-4 py-3 text-sm text-[#252923] transition hover:bg-[#FAF8F2] hover:text-[#CB5B57]"
                                    >
                                        <CalendarDays size={17} />
                                        Meal Planner
                                    </Link>


                                    <Link
                                        to="/grocery-list"
                                        onClick={() => setMenuOpen(false)}
                                        className="flex items-center gap-3 px-4 py-3 text-sm text-[#252923] transition hover:bg-[#FAF8F2] hover:text-[#CB5B57]"
                                    >
                                        <ShoppingBasket size={17} />
                                        Grocery List
                                    </Link>


                                    <div className="my-2 border-t border-gray-100" />


                                    <button
                                        onClick={handleSignOut}
                                        className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-600 transition hover:bg-red-50"
                                    >
                                        <LogOut size={17} />
                                        Sign Out
                                    </button>

                                </div>

                            )}

                        </div>

                    )}

                </div>

            </nav>

        </header>

    )

}

export default Navbar