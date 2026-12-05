import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    '.open-next/**',
    '.wrangler/**',
    'cloudflare-env.d.ts',
    'out/**',
    'build/**',
    'next-env.d.ts',
    'research/**',
    '.taste-skill/**',
    // Liquid Glass UI (bilalgursen/liquid-glass): vendored, copied verbatim.
    'src/components/liquid-glass/**',
    // Singularity (AppKade, CC BY-NC-SA 3.0): vendored, copied verbatim.
    'src/lib/singularity.js',
  ]),
])

export default eslintConfig
