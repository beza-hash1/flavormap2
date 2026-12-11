import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { User, Mail, Camera, Save, LogOut, Upload } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

function ProfilePage() {
    const { user, signOut } = useAuth()
    const navigate = useNavigate()

    // Profile information
    const [displayName, setDisplayName] = useState('')
    const [avatarUrl, setAvatarUrl] = useState('')

    // Image upload
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [previewUrl, setPreviewUrl] = useState('')

    // Loading states
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [uploadingAvatar, setUploadingAvatar] = useState(false)

    const [message, setMessage] = useState('')
    const [errorMessage, setErrorMessage] = useState('')

    // Generate a temporary image preview
    useEffect(() => {
        if (!selectedFile) {
            setPreviewUrl('')
            return
        }

        const objectUrl = URL.createObjectURL(selectedFile)
        setPreviewUrl(objectUrl)

        return () => URL.revokeObjectURL(objectUrl)
    }, [selectedFile])

    // Load profile information
    useEffect(() => {
        async function loadProfile() {
            if (!user) return

            setLoading(true)

            const { data, error } = await supabase
                .from('profiles')
                .select('display_name, avatar_url')
                .eq('id', user.id)
                .single()

            if (error) {
                console.error('Profile loading error:', error)
                setErrorMessage('Unable to load your profile.')
            } else {
                setDisplayName(data.display_name || '')
                setAvatarUrl(data.avatar_url || '')
            }

            setLoading(false)
        }

        loadProfile()
    }, [user])

    // Select an image from the device
    function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0]

        if (!file) return

        setMessage('')
        setErrorMessage('')

        if (!file.type.startsWith('image/')) {
            setErrorMessage('Please select a valid image.')
            event.target.value = ''
            return
        }

        if (file.size > 2 * 1024 * 1024) {
            setErrorMessage('Image must be smaller than 2 MB.')
            event.target.value = ''
            return
        }

        setSelectedFile(file)
    }

    // Upload avatar to Supabase Storage
    async function handleAvatarUpload() {
        if (!user || !selectedFile) return

        setUploadingAvatar(true)
        setMessage('')
        setErrorMessage('')

        try {
            // Verify the current authenticated session
            const { data: sessionData, error: sessionError } =
                await supabase.auth.getSession()

            if (sessionError || !sessionData.session) {
                throw new Error('Your session has expired. Please log in again.')
            }

            if (sessionData.session.user.id !== user.id) {
                throw new Error('Authentication mismatch. Please log in again.')
            }

            // Create a unique file path for this upload
            const filePath = `${user.id}/${Date.now()}-${selectedFile.name}`

            console.log('Uploading avatar:', {
                userId: user.id,
                filePath,
                bucket: 'avatars',
            })

            // Upload image
            const { data, error } = await supabase.storage
                .from('avatars')
                .upload(filePath, selectedFile, {
                    contentType: selectedFile.type,
                    cacheControl: '3600',
                })

            if (error) {
                throw error
            }

            // Generate public image URL
            const { data: publicUrlData } = supabase.storage
                .from('avatars')
                .getPublicUrl(data.path)

            const publicUrl = publicUrlData.publicUrl

            // Save avatar URL in the user's profile
            const { error: updateError } = await supabase
                .from('profiles')
                .update({
                    avatar_url: publicUrl,
                    updated_at: new Date().toISOString(),
                })
                .eq('id', user.id)

            if (updateError) {
                throw updateError
            }

            setAvatarUrl(publicUrl)
            setSelectedFile(null)
            setMessage('Profile picture updated successfully.')

        } catch (error) {
            console.error('Avatar upload error:', error)

            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : 'Unable to upload profile picture.'
            )
        } finally {
            setUploadingAvatar(false)
        }
    }

    // Save display name
    async function handleSave(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        if (!user) return

        if (!displayName.trim()) {
            setErrorMessage('Display name cannot be empty.')
            return
        }

        setSaving(true)
        setMessage('')
        setErrorMessage('')

        const { error } = await supabase
            .from('profiles')
            .update({
                display_name: displayName.trim(),
                updated_at: new Date().toISOString(),
            })
            .eq('id', user.id)

        if (error) {
            console.error('Profile update error:', error)
            setErrorMessage('Unable to update your profile.')
        } else {
            setMessage('Profile updated successfully.')
        }

        setSaving(false)
    }

    // Sign out
    async function handleSignOut() {
        const { error } = await signOut()

        if (error) {
            setErrorMessage('Unable to sign out.')
            return
        }

        navigate('/login', { replace: true })
    }

    // Determine what avatar to display
    const displayedAvatar = previewUrl || avatarUrl

    const initial = displayName.trim()
        ? displayName.trim().charAt(0).toUpperCase()
        : null

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FAF8F2]">
                <p className="text-[#252923]">Loading your profile...</p>
            </div>
        )
    }

    return (
        <main className="min-h-screen bg-[#FAF8F2] px-4 py-12">

            <div className="mx-auto max-w-2xl">

                {/* Heading */}
                <div className="mb-8">
                    <p className="text-sm font-semibold uppercase tracking-widest text-[#CB5B57]">
                        Your account
                    </p>

                    <h1 className="mt-2 text-3xl font-bold text-[#252923]">
                        My Profile
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Manage your personal information and account settings.
                    </p>
                </div>

                {/* Profile card */}
                <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">

                    {/* Avatar section */}
                    <div className="mb-8 flex flex-col items-center">

                        <div className="relative">

                            <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-[#F5E5E2]">

                                {displayedAvatar ? (
                                    <img
                                        src={displayedAvatar}
                                        alt="Profile picture"
                                        className="h-full w-full object-cover"
                                    />
                                ) : initial ? (
                                    <span className="text-5xl font-semibold text-[#CB5B57]">
                                        {initial}
                                    </span>
                                ) : (
                                    <User size={48} className="text-[#CB5B57]" />
                                )}

                            </div>

                            <label
                                htmlFor="avatar-upload"
                                className="absolute bottom-1 right-1 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#CB5B57] text-white shadow-md transition hover:bg-[#b64c48]"
                            >
                                <Camera size={18} />
                            </label>

                            <input
                                id="avatar-upload"
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                className="hidden"
                                onChange={handleAvatarChange}
                            />

                        </div>

                        <h2 className="mt-4 text-lg font-semibold text-[#252923]">
                            {displayName || 'Your profile'}
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Your FlavorMap identity
                        </p>

                        {selectedFile && (
                            <button
                                onClick={handleAvatarUpload}
                                disabled={uploadingAvatar}
                                className="mt-4 flex items-center gap-2 rounded-lg bg-[#CB5B57] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#b64c48] disabled:opacity-50"
                            >
                                <Upload size={16} />

                                {uploadingAvatar
                                    ? 'Uploading...'
                                    : 'Upload Picture'}
                            </button>
                        )}

                        <p className="mt-3 text-xs text-gray-400">
                            PNG, JPG or WEBP. Maximum 2 MB.
                        </p>

                    </div>

                    <hr className="mb-8 border-gray-100" />

                    {/* Profile form */}
                    <form onSubmit={handleSave} className="space-y-6">

                        <div>
                            <label
                                htmlFor="displayName"
                                className="mb-2 block text-sm font-medium text-[#252923]"
                            >
                                Display Name
                            </label>

                            <div className="relative">
                                <User
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="displayName"
                                    type="text"
                                    value={displayName}
                                    onChange={(e) => setDisplayName(e.target.value)}
                                    placeholder="Enter your name"
                                    className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-[#252923] outline-none transition focus:border-[#CB5B57]"
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-medium text-[#252923]"
                            >
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="email"
                                    type="email"
                                    value={user?.email || ''}
                                    disabled
                                    className="w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-gray-500"
                                />
                            </div>

                            <p className="mt-2 text-xs text-gray-400">
                                Your email is managed by your authentication account.
                            </p>
                        </div>

                        {/* Feedback */}
                        {message && (
                            <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                                {message}
                            </p>
                        )}

                        {errorMessage && (
                            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                {errorMessage}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={saving}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#CB5B57] py-3 font-medium text-white transition hover:bg-[#b64c48] disabled:opacity-50"
                        >
                            <Save size={18} />

                            {saving ? 'Saving...' : 'Save Changes'}
                        </button>

                    </form>

                    <hr className="my-8 border-gray-100" />

                    {/* Sign out */}
                    <button
                        onClick={handleSignOut}
                        className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 py-3 font-medium text-red-600 transition hover:bg-red-50"
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>

                </div>

            </div>

        </main>
    )
}

export default ProfilePage