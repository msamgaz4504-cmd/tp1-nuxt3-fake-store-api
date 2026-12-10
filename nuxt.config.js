export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  modules: ['@nuxtjs/tailwindcss'],
  app: {
    head: {
      title: 'VERDÉ — Everyday essentials, elevated',
      meta: [
        { name: 'description', content: 'Explore a considered collection powered by Fake Store API. A Nuxt 3 storefront concept.' },
        { name: 'theme-color', content: '#103e2e' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap' }
      ]
    }
  }
})
