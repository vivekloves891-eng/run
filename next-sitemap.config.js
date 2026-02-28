module.exports = {
  siteUrl: process.env.NEXTAUTH_URL || 'https://your-domain.vercel.app',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  exclude: ['/admin/**', '/api/**', '/auth/**', '/payment/**'],
}
