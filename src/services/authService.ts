import { supabase } from "../lib/supabase"

// Register a new user
export async function signUp(
    email: string,
    password: string,
    displayName: string
) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                display_name: displayName,
            },
        },
    })

    return { data, error }
}

// Log in an existing user
export async function signIn(
    email: string,
    password: string
) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    return { data, error }
}

// Log out the current user
export async function signOut() {
    const { error } = await supabase.auth.signOut()

    return { error }
}

// Get the current session
export async function getCurrentSession() {
    const { data, error } = await supabase.auth.getSession()

    return { data, error }
}