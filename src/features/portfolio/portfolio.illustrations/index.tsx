import { cn } from 'cn';

import { VocabularyCatalog } from './components/vocabulary-catalog/VocabularyCatalog';
import { WritingStack } from './components/writing-stack/WritingStack';

const sceneClassName =
  'pointer-events-none absolute -z-10 fill-none stroke-current text-muted-foreground/25 select-none';

export function PortfolioIllustrations() {
  return (
    <div aria-hidden>
      <div
        className={cn(
          sceneClassName,
          'right-full -bottom-4 -mr-16 w-80 tall:bottom-1/6 2xl:w-96',
        )}
      >
        <WritingStack />
      </div>
      <div
        className={cn(
          sceneClassName,
          '-bottom-6 left-full -ml-4 w-72 tall:bottom-1/12 2xl:w-80',
        )}
      >
        <VocabularyCatalog />
      </div>
    </div>
  );
}
