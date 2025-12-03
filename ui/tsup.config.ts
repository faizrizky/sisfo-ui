import { defineConfig } from 'tsup'
import { preserveDirectivesPlugin } from 'esbuild-plugin-preserve-directives'

export default defineConfig({
  entry: [
    'src/components/*.tsx',
    'src/index.ts',
    'src/lib/utils.ts',
    'src/hooks/index.ts',
    'src/types/index.ts',
    'src/dto.ts',
    'src/enums.ts',
  ],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: false,
  outDir: 'dist',
  skipNodeModulesBundle: true,
  external: ['react', 'react-dom', 'next'],
  esbuildPlugins: [
    preserveDirectivesPlugin({
      directives: ['use client', 'use strict'],
      include: /\.(js|ts|jsx|tsx)$/,
      exclude: /node_modules/,
    }),
  ],
})
