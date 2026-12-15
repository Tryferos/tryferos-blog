import { cn } from 'cn';

import { BlueprintDrawing } from '@/components/blueprint-drawing/BlueprintDrawing.shared';
import { IndexingEngine } from './components/IndexingEngine';
import { LexiconWheel } from './components/LexiconWheel';
import { VocabularyCatalog } from './components/vocabulary-catalog/VocabularyCatalog';
import { WritingStack } from './components/writing-stack/WritingStack';
import { hubSheet } from '@/data/blueprint-sheets/hub.sheet';
import { pipelineSheet } from '@/data/blueprint-sheets/pipeline.sheet';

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
          '-bottom-40 -left-24 w-lg -rotate-12 text-muted-foreground/10',
        )}
      >
        <BlueprintDrawing sheet={hubSheet} />
      </div>
      <div
        className={cn(
          distantSceneClassName,
          'bottom-8 left-full ml-4 w-20 rotate-2 text-muted-foreground/35 2xl:w-24',
        )}
      >
        <BlueprintDrawing sheet={pipelineSheet} />
      </div>
      <div
        className={cn(
          distantSceneClassName,
          '-top-6 right-full mr-10 w-24 rotate-3 text-muted-foreground/30 2xl:mr-16 2xl:w-28',
        )}
      >
        <IndexingEngine />
      </div>
      <div
        className={cn(
          distantSceneClassName,
          'top-1/3 left-full ml-44 w-32 -rotate-6 2xl:ml-64 2xl:w-36',
        )}
      >
        <LexiconWheel />
      </div>
      <div
        className={cn(
          sceneClassName,
          'top-1/2 right-full mr-14 w-sm text-muted-foreground/20 2xl:mr-28 2xl:w-md',
        )}
      >
        <WritingStack />
      </div>
      <div
        className={cn(
          sceneClassName,
          'top-0 left-full ml-20 w-44 2xl:ml-32 2xl:w-52',
        )}
      >
        <VocabularyCatalog />
      </div>
    </div>
  );
}
