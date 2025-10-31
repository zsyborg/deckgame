import { defineConfig, type PluginOption } from 'vite'
import react from '@vitejs/plugin-react'
import compression from 'vite-plugin-compression'
import imageMin from 'vite-plugin-imagemin'

const DEFAULT_PLUGINS: PluginOption = [
  react()
]

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  if (mode === 'production') {
    return {
      plugins: [...DEFAULT_PLUGINS, compression()],
      define: {
        global: 'window',
        Buffer: ['buffer', 'Buffer'],
      },
    }
  },


  return {
    plugins: DEFAULT_PLUGINS,
    test: {
      environment: 'happy-dom',
      setupFiles: ['./src/test-setup.ts'],
    },
  }
})
