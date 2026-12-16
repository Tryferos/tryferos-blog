export const sceneDevices = [
  { slug: 'web', label: 'Web' },
  { slug: 'mobile', label: 'Mobile' },
] as const;

export const scenePasses = [
  { slug: 'before', label: 'Before' },
  { slug: 'after', label: 'After' },
] as const;

export const scenePassSlugs = { before: 'before', after: 'after' } as const;
