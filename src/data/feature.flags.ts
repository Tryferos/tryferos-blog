import { environment } from '@/data/environment';

export const featureFlags = {
  upcomingArticles: environment.isDevelopment,
  travelAgent: environment.isDevelopment,
};
