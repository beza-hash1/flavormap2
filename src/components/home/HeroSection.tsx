import heroFood from '../../assets/food.png'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

function HeroSection() {
    return (
        <section
            className="relative min-h-[420px] md:min-h-[460px] bg-cover bg-center flex items-center"
            style={{ backgroundImage: `url(${heroFood})` }}
        >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Hero content */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12 md:py-16">

                <div className="max-w-2xl text-center mx-auto">

                    <p className="text-xs md:text-sm font-semibold tracking-[0.2em] text-[#F2B3A9] uppercase mb-4">
                        YOUR NEXT FAVORITE MEAL STARTS HERE
                    </p>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
                        Discover recipes.
                        <span className="text-[#F2A39A]"> Find your flavor.</span>
                    </h1>

                    <p className="text-sm md:text-base text-white/85 leading-relaxed mb-8 max-w-xl mx-auto">
                        Explore delicious recipes from around the world, discover new
                        flavors, and find inspiration for your next meal.
                    </p>

                    <Link
                        to="/discover"
                        className="inline-flex items-center gap-2 bg-[#CB5B57] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#b84d49] transition-colors shadow-lg"
                    >
                        Explore Recipes
                        <ArrowRight size={18} />
                    </Link>

                </div>
            </div>
        </section>
    )
}

export default HeroSection