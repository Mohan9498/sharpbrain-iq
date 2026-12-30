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

        // 1. Preload the hashed hero LCP WebP image on Home and Home section routes
        const heroAsset = Object.keys(bundle).find(
          (key) => key.includes('neuro-bg') && key.endsWith('.webp')
        )
        const jsKeys = Object.keys(bundle).filter((k) => k.startsWith('assets/') && k.endsWith('.js'))
        const homeBelowChunk = jsKeys.find((k) => k.includes('HomeBelowFold-'))
        const scorePanelChunk = jsKeys.find((k) => k.includes('AcademicScorePanel-'))
        if (heroAsset) {
          const sectionExtras = [homeBelowChunk, scorePanelChunk].filter(Boolean).map((k) => `/${k}`)
          const preloadScript = `<script>var p=location.pathname;if(p==='/'||p==='/how-it-works'||p==='/benefits'||p==='/showcase'){var l=document.createElement('link');l.rel='preload';l.as='image';l.type='image/webp';l.href='/${heroAsset}';l.fetchPriority='high';document.head.appendChild(l);if(p!=='/')${JSON.stringify(sectionExtras)}.forEach(function(h){var m=document.createElement('link');m.rel='modulepreload';m.href=h;document.head.appendChild(m);});}</script>`
          result = result.replace('</head>', `    ${preloadScript}\n  </head>`)
        }

        // 1b. Modulepreload AdminLayout + matching Admin*Page chunk on /admin routes to eliminate 2nd-hop waterfall
        const adminLayoutChunk = jsKeys.find((k) => k.includes('AdminLayout-'))
        const adminRouteChunks: Record<string, string | undefined> = {
          '/admin': jsKeys.find((k) => k.includes('AdminOverviewPage-')),
          '/admin/login': jsKeys.find((k) => k.includes('AdminLoginPage-')),
          '/admin/programs': jsKeys.find((k) => k.includes('AdminProgramsPage-')),
          '/admin/products': jsKeys.find((k) => k.includes('AdminProductsPage-')),
          '/admin/showcase': jsKeys.find((k) => k.includes('AdminShowcasePage-')),
          '/admin/content': jsKeys.find((k) => k.includes('AdminContentPage-')),
          '/admin/inquiries': jsKeys.find((k) => k.includes('AdminInquiriesPage-')),
          '/admin/enrollments': jsKeys.find((k) => k.includes('AdminEnrollmentsPage-')),
          '/admin/settings': jsKeys.find((k) => k.includes('AdminSettingsPage-')),
        }
        if (adminLayoutChunk) {
          const adminPreloadScript = `<script>if(location.pathname.indexOf('/admin')===0){var m=${JSON.stringify(
            adminRouteChunks
          )},c=['/${adminLayoutChunk}'];if(m[location.pathname])c.push('/'+m[location.pathname]);c.forEach(function(h){var l=document.createElement('link');l.rel='modulepreload';l.href=h;document.head.appendChild(l);});}</script>`
          result = result.replace('</head>', `    ${adminPreloadScript}\n  </head>`)
        }

        // 2. Inline the compact CSS bundle so there is zero render-blocking stylesheet request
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
