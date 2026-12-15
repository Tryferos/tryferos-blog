import { cn } from 'cn';

import { VocabularyCatalog } from './components/vocabulary-catalog/VocabularyCatalog';
import { WritingStack } from './components/writing-stack/WritingStack';

const sceneClassName =
  'pointer-events-none absolute hidden fill-none stroke-current text-muted-foreground/45 select-none xl:block';

export function PortfolioIllustrations() {
  return (
    <div aria-hidden>
      <div
        className={cn(sceneClassName, 'top-2 right-full mr-4 w-80 2xl:w-96')}
      >
        <WritingStack />
      </div>
      <div
        className={cn(sceneClassName, 'top-80 left-full ml-10 w-72 2xl:w-80')}
      >
        <VocabularyCatalog />
      </div>
    </div>
  );
}
