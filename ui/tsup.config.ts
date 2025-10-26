import { defineConfig } from 'tsup'

// eslint-disable-next-line no-undef
const isProd = process.env.NODE_ENV === 'production'

export default defineConfig({
  entry: ['src/**/*.{ts,tsx}'],
  format: ['esm', 'cjs'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: false,
  outDir: 'dist',
  minify: isProd,
  treeshake: false,
  // @ts-expect-error Preserve module still work
  preserveModules: true,
  skipNodeModulesBundle: true,
  external: ['react', 'react-dom', 'next'],
})
