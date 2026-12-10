import { environment } from '@/data/environment';

export const featureFlags = {
  travelAgent: environment.isDevelopment,
  aiVocabulary: environment.isDevelopment,
};
