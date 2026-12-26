import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function mobilePerfPlugin(): Plugin {
  return {
    name: 'sharpbrain-mobile-perf',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const bundle = ctx.bundle
        if (!bundle) return html

        let result = html

        // 1. Preload the hashed hero LCP WebP image on byte 1 (eliminates LCP request discovery delay)
        const heroAsset = Object.keys(bundle).find(
          (key) => key.includes('neuro-bg') && key.endsWith('.webp')
        )
        if (heroAsset) {
          const preloadTag = `<link rel="preload" as="image" type="image/webp" href="/${heroAsset}" fetchpriority="high" />`
          result = result.replace('</head>', `    ${preloadTag}\n  </head>`)
        }

        return result
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), mobilePerfPlugin()],
  build: {
    target: 'es2022',
    cssMinify: true,
    reportCompressedSize: true,
  },
})
