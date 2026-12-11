import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, Mail, Lock, UserPlus } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function SignUpPage() {
    const { signUp } = useAuth()
    const navigate = useNavigate()

    const [displayName, setDisplayName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const [loading, setLoading] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')
    const [successMessage, setSuccessMessage] = useState('')

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()

        setErrorMessage('')
        setSuccessMessage('')

        if (!displayName.trim()) {
            setErrorMessage('Please enter your name.')
            return
        }

        if (password.length < 8) {
            setErrorMessage('Password must contain at least 8 characters.')
            return
        }

        if (password !== confirmPassword) {
            setErrorMessage('Passwords do not match.')
            return
        }

        setLoading(true)

        const { error } = await signUp(
            email.trim(),
            password,
            displayName.trim()
        )

        if (error) {
            setErrorMessage(error.message)
            setLoading(false)
            return
        }

        setSuccessMessage(
            'Your account has been created. Check your email if verification is required.'
        )

        setLoading(false)

        // If Supabase created an active session, navigate to the profile.
        // Otherwise, the user must verify their email first.
        // The session check is handled by the auth state in AuthContext.
        navigate('/login', {
            state: { message: 'Account created. You can now sign in or verify your email.' },
        })
    }

    return (
        <main className="min-h-screen bg-[#FAF8F2] flex items-center justify-center px-6 py-12">

            <div className="w-full max-w-md">

                <div className="text-center mb-8">
                    <p className="text-sm font-semibold uppercase tracking-wider text-[#CB5B57]">
                        Join FlavorMap
                    </p>

                    <h1 className="text-3xl font-bold text-[#252923] mt-3">
                        Create your account
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Save recipes, plan meals and discover new flavors.
                    </p>
                </div>

                <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Display name */}
                        <div>
                            <label className="block text-sm font-medium text-[#252923] mb-2">
                                Your Name
                            </label>

                            <div className="flex items-center border border-gray-200 rounded-xl px-4">
                                <User size={18} className="text-gray-400" />

                                <input
                                    type="text"
                                    value={displayName}
                                    onChange={(e) => setDisplayName(e.target.value)}
                                    placeholder="Enter your name"
                                    autoComplete="name"
                                    className="w-full p-3 outline-none"
                                    required
                                />
                            </div>
                        </div>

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
                                    className="w-full p-3 outline-none"
                                    required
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
                                    placeholder="At least 8 characters"
                                    autoComplete="new-password"
                                    className="w-full p-3 outline-none"
                                    required
                                />
                            </div>
                        </div>

                        {/* Confirm password */}
                        <div>
                            <label className="block text-sm font-medium text-[#252923] mb-2">
                                Confirm Password
                            </label>

                            <div className="flex items-center border border-gray-200 rounded-xl px-4">
                                <Lock size={18} className="text-gray-400" />

                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="Enter your password again"
                                    autoComplete="new-password"
                                    className="w-full p-3 outline-none"
                                    required
                                />
                            </div>
                        </div>

                        {/* Error message */}
                        {errorMessage && (
                            <p role="alert" className="text-sm text-red-600">
                                {errorMessage}
                            </p>
                        )}

                        {/* Success message */}
                        {successMessage && (
                            <p role="status" className="text-sm text-green-700">
                                {successMessage}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 bg-[#CB5B57] text-white py-3 rounded-xl hover:bg-[#b84e4a] disabled:opacity-50 transition-colors"
                        >
                            <UserPlus size={18} />

                            {loading ? 'Creating account...' : 'Create Account'}
                        </button>

                    </form>

                    <p className="text-center text-sm text-gray-500 mt-6">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="text-[#CB5B57] font-semibold hover:underline"
                        >
                            Sign in
                        </Link>
                    </p>

                </section>

            </div>
        </main>
    )
}

export default SignUpPage