import type { StateStorage } from "zustand/middleware"

// Currently active Supabase user
let activeUserId: string | null = null

// Prevent storage writes while switching accounts
let writesPaused = false

// Make account switches happen sequentially
let switchQueue: Promise<void> = Promise.resolve()


export const userScopedStorage: StateStorage = {

    getItem: (name) => {

        if (!activeUserId) {
            return null
        }

        const userKey = `${name}-${activeUserId}`

        return localStorage.getItem(userKey)

    },


    setItem: (name, value) => {

        if (!activeUserId || writesPaused) {
            return
        }

        const userKey = `${name}-${activeUserId}`

        localStorage.setItem(userKey, value)

    },


    removeItem: (name) => {

        if (!activeUserId || writesPaused) {
            return
        }

        const userKey = `${name}-${activeUserId}`

        localStorage.removeItem(userKey)

    },

}


// Switch the storage to another user's account
export function switchUserStorage(
    userId: string | null,
    resetStores: () => void,
    rehydrateStores: () => Promise<void>
) {

    const task = switchQueue.then(async () => {

        // Nothing to do if the same account is already active
        if (activeUserId === userId) {
            return
        }

        writesPaused = true

        try {

            // Select the new account
            activeUserId = userId

            // Remove the previous account's data from memory
            resetStores()

            // Load the new account's saved data
            await rehydrateStores()

        } finally {

            writesPaused = false

        }

    })

    switchQueue = task.catch(() => {})

    return task

}