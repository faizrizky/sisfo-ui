import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/**/*.{ts,tsx}'],
  format: ['esm', 'cjs'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: false,
  outDir: 'dist',
  treeshake: false,
  skipNodeModulesBundle: true,
  external: ['react', 'react-dom', 'next'],
})
