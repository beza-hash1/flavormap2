import { Routes, Route } from 'react-router-dom'

import MainLayout from '../components/layout/MainLayout'
import ProtectedRoute from '../components/auth/ProtectedRoute'

import HomePage from '../pages/HomePage'
import DiscoverPage from '../pages/DiscoverPage'
import CategoriesPage from '../pages/CategoriesPage'
import CategoryRecipesPage from '../pages/CategoryRecipesPage'
import RecipeDetailsPage from '../pages/RecipeDetailsPage'

import FavoritesPage from '../pages/FavoritesPage'
import MealPlannerPage from '../pages/MealPlannerPage'
import GroceryListPage from '../pages/GroceryListPage'


import SignUpPage from '../pages/SignUpPage'
import LoginPage from '../pages/LoginPage'
import ProfilePage from '../pages/ProfilePage'

function AppRoutes() {
    return (
        <Routes>

            {/* Authentication pages */}
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Main application layout */}
            <Route element={<MainLayout />}>

                <Route path="/" element={<HomePage />} />

                <Route path="/discover" element={<DiscoverPage />} />

                <Route path="/categories" element={<CategoriesPage />} />

                <Route
                    path="/categories/:categoryName"
                    element={<CategoryRecipesPage />}
                />

                <Route
                    path="/recipes/:id"
                    element={<RecipeDetailsPage />}
                />

                <Route path="/favorites" element={<FavoritesPage />} />

                <Route
                    path="/meal-planner"
                    element={<MealPlannerPage />}
                />

                <Route
                    path="/grocery-list"
                    element={<GroceryListPage />}
                />

                
<Route element={<ProtectedRoute />}>
    <Route path="/profile" element={<ProfilePage />} />
</Route>
            </Route>

        </Routes>
    )
}

export default AppRoutes