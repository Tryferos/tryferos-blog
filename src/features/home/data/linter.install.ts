export const linterPackage = '@tstr/linter';
export const linterDocsUrl =
  'https://github.com/Tryferos/linter/tree/main/packages/linter#readme';
export const linterInstallCommand = `npm i -D ${linterPackage} oxlint`;
export const linterInstallPrompt = `Set up ${linterPackage} in this codebase. It is a set of opinionated TypeScript lint rules that runs in both oxlint and ESLint.

1. Check which linter and package manager this project uses. Keep the current linter. If there is none, use oxlint.
2. Install ${linterPackage} and the linter as dev dependencies with that package manager.
3. Read node_modules/${linterPackage}/README.md. It lists every preset, the extra packages each one needs, its options and a config example for each linter.
4. Tell me which presets fit this codebase and why, then wait for me to choose.
5. Extend the linter config with the presets I choose, install the extra packages they need, and keep the existing rules. The packages are ESM only, so name a new TypeScript config .mts unless package.json has "type": "module".
6. Run the linter and report the number of findings per rule. Do not fix findings, disable rules or add ignores until I ask.

Docs: ${linterDocsUrl}
`;
