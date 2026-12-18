import type { Configuration } from 'lint-staged';

const codeFile = /\.[cm]?[jt]sx?$/;

export default {
  '*.{js,jsx,mjs,cjs,ts,tsx,json,jsonc,md,mdx,yaml,yml,css}': files => {
    const codeFiles = files.filter(file => codeFile.test(file));
    const hasCodeFiles = codeFiles.length > 0;
    const fix = `oxlint --fix --deny-warnings --no-error-on-unmatched-pattern ${codeFiles.join(' ')}`;
    return hasCodeFiles ? [fix, 'bun check'] : ['bun check'];
  },
} satisfies Configuration;
