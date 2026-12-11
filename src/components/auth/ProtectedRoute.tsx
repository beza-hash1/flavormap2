import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

function ProtectedRoute() {
    const { user, loading } = useAuth()
    const location = useLocation()

    // Wait until Supabase checks the session
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FAF8F2]">
                <p className="text-[#252923]">Checking authentication...</p>
            </div>
        )
    }

    // Redirect unauthenticated users to login
    if (!user) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        )
    }

    // Allow authenticated users to access the requested page
    return <Outlet />
}

export default ProtectedRoute