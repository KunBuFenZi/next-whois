/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n: {
    locales: ['en', 'zh', 'zh-tw', 'de', 'ru', 'ja', 'fr', 'ko'],
    defaultLocale: 'en',
  },
  // Set BUILD_STANDALONE=1 to emit a self-contained server in .next/standalone
  // (used by .github/workflows/build.yaml for plain-Node server deploys).
  ...(process.env.BUILD_STANDALONE ? { output: 'standalone' } : {}),
}

module.exports = nextConfig 