import { cn } from 'cn';

import { IndexingEngine } from './components/IndexingEngine';
import { LexiconWheel } from './components/LexiconWheel';
import { VocabularyCatalog } from './components/vocabulary-catalog/VocabularyCatalog';
import { WritingStack } from './components/writing-stack/WritingStack';

const sceneClassName =
  'pointer-events-none absolute -z-10 fill-none stroke-current text-muted-foreground/25 select-none';

const distantSceneClassName =
  'pointer-events-none absolute -z-20 text-muted-foreground/45 select-none';

export function PortfolioIllustrations() {
  return (
    <div aria-hidden>
      <div
        className={cn(
          distantSceneClassName,
          'top-24 right-full mr-44 w-36 2xl:mr-60 2xl:w-40',
        )}
      >
        <IndexingEngine />
      </div>
      <div
        className={cn(
          distantSceneClassName,
          'top-32 left-full ml-48 w-28 2xl:ml-64 2xl:w-32',
        )}
      >
        <LexiconWheel />
      </div>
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
