import createMDX from '@next/mdx';
import { wgslTurbopackRule } from '@vgpu/wgsl/next';
import type { NextConfig } from 'next';
import { analyticsConfig } from './src/data/analytics.config';

const nextConfig: NextConfig = {
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: { '*.wgsl': wgslTurbopackRule() },
  },
  headers: () =>
    Promise.resolve([
      {
        source: '/_next/static/:path*.woff2',
        headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }],
      },
    ]),
  skipTrailingSlashRedirect: true,
  rewrites: () =>
    Promise.resolve([
      {
        source: `${analyticsConfig.proxyPath}/static/:path*`,
        destination: `${analyticsConfig.assetsHost}/static/:path*`,
      },
      {
        source: `${analyticsConfig.proxyPath}/array/:path*`,
        destination: `${analyticsConfig.assetsHost}/array/:path*`,
      },
      {
        source: `${analyticsConfig.proxyPath}/:path*`,
        destination: `${analyticsConfig.ingestHost}/:path*`,
      },
    ]),
  redirects: () =>
    Promise.resolve([
      {
        source: '/codebase-conventions/comments',
        destination: '/blog/understand-better/comments',
        permanent: true,
      },
      {
        source:
          '/:topic(understand-better|follow-existing-patterns|spend-fewer-tokens|find-faster|improve-existing-patterns)/:article',
        destination: '/blog/:topic/:article',
        permanent: true,
      },
    ]),
};

const withMDX = createMDX({
  options: {
    // Turbopack can only receive plugins by name, not as imported functions.
    remarkPlugins: ['remark-gfm'],
    rehypePlugins: [
      'rehype-slug',
      '@stefanprobst/rehype-extract-toc',
      '@stefanprobst/rehype-extract-toc/mdx',
    ],
  },
});

export default withMDX(nextConfig);
