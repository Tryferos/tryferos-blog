import { cn } from 'cn';

import { BlueprintDrawing } from './components/blueprint-drawing/BlueprintDrawing';
import { IndexingEngine } from './components/IndexingEngine';
import { LexiconWheel } from './components/LexiconWheel';
import { VocabularyCatalog } from './components/vocabulary-catalog/VocabularyCatalog';
import { WritingStack } from './components/writing-stack/WritingStack';
import { hubSheet } from './data/hub.sheet';
import { pipelineSheet } from './data/pipeline.sheet';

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
          'top-96 left-1/3 w-sm rotate-6 text-muted-foreground/10',
        )}
      >
        <BlueprintDrawing sheet={hubSheet} />
      </div>
      <div
        className={cn(
          distantSceneClassName,
          'top-0 left-full ml-60 w-24 -rotate-1 2xl:ml-80 2xl:w-28',
        )}
      >
        <BlueprintDrawing sheet={pipelineSheet} />
      </div>
      <div
        className={cn(
          distantSceneClassName,
          'top-10 right-full mr-56 w-32 -rotate-2 2xl:mr-72 2xl:w-36',
        )}
      >
        <IndexingEngine />
      </div>
      <div
        className={cn(
          distantSceneClassName,
          'bottom-4 left-full ml-48 w-28 rotate-3 2xl:ml-64 2xl:w-32',
        )}
      >
        <LexiconWheel />
      </div>
      <div
        className={cn(
          sceneClassName,
          'right-full -bottom-12 -mr-14 w-80 tall:bottom-1/12 2xl:w-96',
        )}
      >
        <WritingStack />
      </div>
      <div
        className={cn(sceneClassName, 'top-1/5 left-full ml-2 w-64 2xl:w-72')}
      >
        <VocabularyCatalog />
      </div>
    </div>
  );
}
