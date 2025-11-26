import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactCompiler: true,
  transpilePackages: ['@sisfo-remake/ui'],
}

export default nextConfig
