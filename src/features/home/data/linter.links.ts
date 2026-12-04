import {
  IconBook,
  IconBrandGithub,
  IconBrandNpm,
  type Icon,
} from '@tabler/icons-react';

import { linterDocsUrl, linterPackage } from './linter.install';

type LinterLink = { label: string; href: string; icon: Icon };

export const linterLinks: LinterLink[] = [
  {
    label: 'Source code',
    href: 'https://github.com/Tryferos/linter',
    icon: IconBrandGithub,
  },
  {
    label: 'npm package',
    href: `https://www.npmjs.com/package/${linterPackage}`,
    icon: IconBrandNpm,
  },
  { label: 'Docs', href: linterDocsUrl, icon: IconBook },
];
