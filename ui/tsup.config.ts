import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    // Main Components
    index: 'src/index.ts',

    // Utility
    utils: 'src/lib/utils.ts',

    // Hooks
    hooks: 'src/hooks/index.ts',

    // Types
    types: 'src/types/index.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: false,
  outDir: 'dist',
  // treeshake: false,
  skipNodeModulesBundle: true,
  external: ['react', 'react-dom', 'next'],
})
