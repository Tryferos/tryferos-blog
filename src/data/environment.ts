const nodeEnvironments = { development: 'development' } as const;

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;

if (convexUrl === undefined || convexUrl === '') {
  throw new Error('NEXT_PUBLIC_CONVEX_URL is not set');
}

const isDevelopment = process.env.NODE_ENV === nodeEnvironments.development;

export const environment = { convexUrl, isDevelopment };
