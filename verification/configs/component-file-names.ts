// WHY: A component file whose name differs from its component is hard to find from the JSX that uses it.
// SOLVES: Requires each file in a components/ folder to export a component named after the file. A component used by two or more files is named <Name>.shared.tsx, and only then.
import path from 'node:path';
import { createFileComposition } from 'eslint-plugin-project-structure';
import { defineConfig } from 'oxlint';

const componentFiles = 'src/**/components/**/*.tsx';
const componentsPlugin = path.join(
  import.meta.dirname,
  '../plugins/components.plugin.ts',
);

const fileComposition = createFileComposition({
  projectRoot: path.join(import.meta.dirname, '../..'),
  filesRules: [
    {
      filePattern: [
        'src/**/components/!(*.shared).tsx',
        'src/components/shared/*.tsx',
      ],
      rules: [
        {
          selector: ['function', 'arrowFunction'],
          scope: 'fileExport',
          format: '{FileName}',
        },
      ],
    },
  ],
});

export default defineConfig({
  overrides: [
    {
      files: ['src/**/*.{ts,tsx}'],
      jsPlugins: ['eslint-plugin-project-structure'],
      rules: {
        'project-structure/file-composition': ['error', fileComposition],
      },
    },
    {
      files: [componentFiles],
      jsPlugins: [componentsPlugin],
      rules: {
        'components/shared-component-names': [
          'error',
          { flatFolders: ['src/components/ui', 'src/components/shared'] },
        ],
      },
    },
  ],
});
