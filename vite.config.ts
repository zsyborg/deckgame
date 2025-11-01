import { defineConfig, type PluginOption } from 'vite'
import react from '@vitejs/plugin-react'
import compression from 'vite-plugin-compression'
import imageMin from 'vite-plugin-imagemin'
import { NodeGlobalsPolyfillPlugin } from '@esbuild-plugins/node-globals-polyfill';
// import { buffer } from 'stream/consumers';



const DEFAULT_PLUGINS: PluginOption = [
  react(),
  imageMin({
    optipng: {
      optimizationLevel: 7,
    },
    mozjpeg: {
      quality: 20,
    },
    pngquant: {
      quality: [0.8, 0.9],
      speed: 4,
    },
  }),
  NodeGlobalsPolyfillPlugin({
    buffer:true
  })
]


// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const config = {
    plugins: DEFAULT_PLUGINS,
    define: {
      global: 'window',
    },
    resolve: {
      alias: {
        buffer: 'buffer',
        stream: 'stream-browserify'
      },
    },
    optimizeDeps: {
    esbuildOptions: {
      define: {
        global: 'globalThis'
      }
    }
  }
  }

  if (mode === 'production') {
    return {
      ...config,
      plugins: [...DEFAULT_PLUGINS, compression()],
    }
  }

  return {
    ...config,
    test: {
      environment: 'happy-dom',
      setupFiles: ['./src/test-setup.ts'],
    },
    define: {
        global: 'window',
        Buffer: ['buffer', 'Buffer'],
      },
      resolve:{
        alias:{
          buffer: 'buffer',
          stream: 'stream-browserify'
        }
      },
      optimizeDeps: {
      esbuildOptions: {
        define: {
          global: 'globalThis'
        }
      }
    }
  }
})
