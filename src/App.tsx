import AppRoutes from './routes/AppRoutes'
import { useAuth } from './context/AuthContext'

function App() {
    const { loading } = useAuth()

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FAF8F2]">
                <div className="text-center">
                    <div className="w-8 h-8 border-4 border-[#CB5B57] border-t-transparent rounded-full animate-spin mx-auto mb-4" />

                    <p className="text-[#252923] font-medium">
                        Loading FlavorMap...
                    </p>
                </div>
            </div>
        )
    }

    return <AppRoutes />
}

export default App