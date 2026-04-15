import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['sb-67xdbhxp6yln.vercel.run', 'sb-6ajw83muaei5.vercel.run'],
  },
})
