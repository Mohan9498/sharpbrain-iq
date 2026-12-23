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
          (key) => key.includes('founder-portrait-opt') && key.endsWith('.webp')
        )
        if (heroAsset) {
          const preloadTag = `<link rel="preload" as="image" type="image/webp" href="/${heroAsset}" fetchpriority="high" />`
          result = result.replace('</head>', `    ${preloadTag}\n  </head>`)
        }

        // 2. Inline the single compact CSS bundle (eliminates render-blocking CSS request on Slow 4G)
        const cssAssetKey = Object.keys(bundle).find(
          (key) => key.startsWith('assets/index-') && key.endsWith('.css')
        )
        if (cssAssetKey) {
          const cssAsset = bundle[cssAssetKey]
          if (cssAsset && cssAsset.type === 'asset' && typeof cssAsset.source === 'string') {
            const linkRegex = new RegExp(`<link[^>]*href="/${cssAssetKey.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>`)
            if (linkRegex.test(result)) {
              result = result.replace(linkRegex, `<style>${cssAsset.source}</style>`)
            }
          }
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
