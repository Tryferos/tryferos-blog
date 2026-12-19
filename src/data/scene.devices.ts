import { IconDeviceDesktop, IconDeviceMobile } from '@tabler/icons-react';

export const sceneDevices = [
  { slug: 'web', label: 'Web', icon: IconDeviceDesktop },
  { slug: 'mobile', label: 'Mobile', icon: IconDeviceMobile },
] as const;

export const scenePasses = [
  { slug: 'before', label: 'Before' },
  { slug: 'after', label: 'After' },
] as const;

export const scenePassSlugs = { before: 'before', after: 'after' } as const;
