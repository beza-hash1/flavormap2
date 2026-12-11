import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  console.log('Vite URL exists:', !!env.VITE_SUPABASE_URL)
  console.log('Vite key exists:', !!env.VITE_SUPABASE_PUBLISHABLE_KEY)

  return {
    plugins: [react(), tailwindcss()],
  }
})