import { readdirSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { CAUSAL_MONUMENTS } from './src/data/causalLandscape'

export default defineConfig({
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  plugins: [
    react(),
    {
      name: 'public-gallery-images',
      apply: 'build',
      // Vite copies public/ in full. Only publish the gallery's selected images.
      writeBundle({ dir }) {
        if (!dir) throw new Error('Missing build output directory')
        const gallery = new Set(CAUSAL_MONUMENTS.flatMap(work => work.gallery.map(image => image.src)))
        const memory = join(dir, 'memory')
        for (const file of readdirSync(memory)) {
          if (!gallery.has('/memory/' + file)) unlinkSync(join(memory, file))
        }
      },
    },
  ],
})
