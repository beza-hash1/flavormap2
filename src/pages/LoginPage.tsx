import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Mail, Lock, LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function LoginPage() {
    const { signIn } = useAuth()

    const navigate = useNavigate()
    const location = useLocation()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const [loading, setLoading] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')

    const registrationMessage = location.state?.message

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()

        setErrorMessage('')
        setLoading(true)

        const { error } = await signIn(email.trim(), password)

        if (error) {
            setErrorMessage(error.message)
            setLoading(false)
            return
        }

        navigate('/profile', { replace: true })
    }

    return (
        <main className="min-h-screen bg-[#FAF8F2] flex items-center justify-center px-6 py-12">

            <div className="w-full max-w-md">

                {/* Heading */}
                <div className="text-center mb-8">

                    <p className="text-sm font-semibold uppercase tracking-wider text-[#CB5B57]">
                        Welcome back
                    </p>

                    <h1 className="text-3xl font-bold text-[#252923] mt-3">
                        Sign in to FlavorMap
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Your favorite recipes are waiting for you.
                    </p>

                </div>

                {/* Login form */}
                <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">

                    {registrationMessage && (
                        <p className="text-sm text-green-700 bg-green-50 p-3 rounded-lg mb-5">
                            {registrationMessage}
                        </p>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-[#252923] mb-2">
                                Email Address
                            </label>

                            <div className="flex items-center border border-gray-200 rounded-xl px-4">

                                <Mail size={18} className="text-gray-400" />

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    required
                                    className="w-full p-3 outline-none"
                                />

                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-[#252923] mb-2">
                                Password
                            </label>

                            <div className="flex items-center border border-gray-200 rounded-xl px-4">

                                <Lock size={18} className="text-gray-400" />

                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                    className="w-full p-3 outline-none"
                                />

                            </div>
                        </div>

                        {/* Error message */}
                        {errorMessage && (
                            <p role="alert" className="text-sm text-red-600">
                                {errorMessage}
                            </p>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 bg-[#CB5B57] text-white py-3 rounded-xl hover:bg-[#b84e4a] disabled:opacity-50 transition-colors"
                        >

                            <LogIn size={18} />

                            {loading ? 'Signing in...' : 'Sign In'}

                        </button>

                    </form>

                    {/* Sign up link */}
                    <p className="text-center text-sm text-gray-500 mt-6">

                        Don't have an account?{' '}

                        <Link
                            to="/signup"
                            className="text-[#CB5B57] font-semibold hover:underline"
                        >
                            Create an account
                        </Link>

                    </p>

                </section>

            </div>

        </main>
    )
}

export default LoginPage