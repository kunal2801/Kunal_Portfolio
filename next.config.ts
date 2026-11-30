import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* Disable Cache Components for @opennextjs/cloudflare workerd compatibility (opennextjs-cloudflare#1318). */
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default nextConfig

import('@opennextjs/cloudflare').then((m) => m.initOpenNextCloudflareForDev())
