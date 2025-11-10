import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/components/**/*.{ts,tsx}'],
  format: ['esm', 'cjs'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: false,
  outDir: 'dist',
  treeshake: false,
  // @ts-expect-error Preserve module still work
  preserveModules: true,
  skipNodeModulesBundle: true,
  external: ['react', 'react-dom', 'next'],
})
