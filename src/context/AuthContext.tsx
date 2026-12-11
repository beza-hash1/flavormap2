import {
    createContext,
    useContext,
    useEffect,
    useState,
    useCallback,
    type ReactNode,
} from "react"

import type { Session, User } from "@supabase/supabase-js"

import {
    signUp as registerUser,
    signIn as loginUser,
    signOut as logoutUser,
} from "../services/authService"

import { supabase } from "../lib/supabase"

import { useFavoriteStore } from "../store/favoriteStore"
import { useMealPlannerStore } from "../store/mealPlannerStore"
import { useGroceryListStore } from "../store/groceryListStore"
import { switchUserStorage } from "../store/userStorage"


// Information stored in the profiles table
export interface UserProfile {
    display_name: string | null
    avatar_url: string | null
}


interface AuthContextType {
    user: User | null
    session: Session | null
    profile: UserProfile | null
    loading: boolean

    refreshProfile: () => Promise<void>

    signUp: (
        email: string,
        password: string,
        displayName: string
    ) => Promise<{ error: Error | null }>

    signIn: (
        email: string,
        password: string
    ) => Promise<{ error: Error | null }>

    signOut: () => Promise<{ error: Error | null }>
}


const AuthContext = createContext<AuthContextType | undefined>(undefined)


export function AuthProvider({ children }: { children: ReactNode }) {

    const [user, setUser] = useState<User | null>(null)
    const [session, setSession] = useState<Session | null>(null)
    const [profile, setProfile] = useState<UserProfile | null>(null)
    const [loading, setLoading] = useState(true)


    // Switch all Zustand stores to the authenticated user's storage
    const switchAccount = async (userId: string | null) => {

        await switchUserStorage(
            userId,

            // Reset previous account's data in memory
            () => {
                useFavoriteStore.setState({
                    favorites: [],
                })

                useMealPlannerStore.setState({
                    plannedMeals: [],
                })

                useGroceryListStore.setState({
                    favoriteRecipeIds: [],
                    manualItems: [],
                    checkedItems: [],
                })
            },

            // Load the new account's saved data
            async () => {
                await Promise.all([
                    useFavoriteStore.persist.rehydrate(),
                    useMealPlannerStore.persist.rehydrate(),
                    useGroceryListStore.persist.rehydrate(),
                ])
            }
        )

    }


    // Listen for authentication changes
    useEffect(() => {

        let mounted = true

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(
            async (_event, newSession) => {

                if (!mounted) return

                setLoading(true)

                try {

                    await switchAccount(
                        newSession?.user.id ?? null
                    )

                } catch (error) {

                    console.error(
                        "Account storage switching error:",
                        error
                    )

                } finally {

                    if (mounted) {

                        setSession(newSession)
                        setUser(newSession?.user ?? null)
                        setLoading(false)

                    }

                }

            }
        )

        return () => {
            mounted = false
            subscription.unsubscribe()
        }

    }, [])


    // Fetch the current user's profile
    const refreshProfile = useCallback(async () => {

        if (!user) {
            setProfile(null)
            return
        }

        const { data, error } = await supabase
            .from("profiles")
            .select("display_name, avatar_url")
            .eq("id", user.id)
            .maybeSingle()

        if (error) {
            console.error("Profile loading error:", error)
            return
        }

        setProfile(data)

    }, [user])


    // Load profile whenever authenticated user changes
    useEffect(() => {

        refreshProfile()

    }, [refreshProfile])


    // Register a new account
    async function handleSignUp(
        email: string,
        password: string,
        displayName: string
    ) {

        const { error } = await registerUser(
            email,
            password,
            displayName
        )

        return { error }

    }


    // Sign in
    async function handleSignIn(
        email: string,
        password: string
    ) {

        const { error } = await loginUser(email, password)

        return { error }

    }


    // Sign out
    async function handleSignOut() {

        const { error } = await logoutUser()

        return { error }

    }


    return (
        <AuthContext.Provider
            value={{
                user,
                session,
                profile,
                loading,
                refreshProfile,
                signUp: handleSignUp,
                signIn: handleSignIn,
                signOut: handleSignOut,
            }}
        >
            {children}
        </AuthContext.Provider>
    )

}


export function useAuth() {

    const context = useContext(AuthContext)

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider")
    }

    return context

}