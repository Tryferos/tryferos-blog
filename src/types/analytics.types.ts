import type {
  analyticsEvents,
  copySources,
  styleSwitchMethods,
  termOpenTriggers,
} from '@/data/analytics.events';
import type { SceneDevice, ScenePass } from '@/types/reward-scene.types';
import type {
  RewardScene,
  UiStyle,
  VocabularySectionSlug,
} from '@/types/vocabulary.types';

type AnalyticsEvents = typeof analyticsEvents;

export type AnalyticsEvent = AnalyticsEvents[keyof AnalyticsEvents];

export type CopySource = (typeof copySources)[keyof typeof copySources];

export type TermOpenTrigger =
  (typeof termOpenTriggers)[keyof typeof termOpenTriggers];

type StyleSwitchMethod =
  (typeof styleSwitchMethods)[keyof typeof styleSwitchMethods];

export type TrackedTerm = { section: string; term: string };

export type AnalyticsEventProperties = {
  [analyticsEvents.articleHeartTapped]: {
    article_slug: string;
    tap_count: number;
  };
  [analyticsEvents.articleHeartFilled]: { article_slug: string };
  [analyticsEvents.vocabularyHeartTapped]: {
    section_slug: VocabularySectionSlug;
    tap_count: number;
  };
  [analyticsEvents.vocabularyHeartFilled]: {
    section_slug: VocabularySectionSlug;
  };
  [analyticsEvents.contentCopied]: { source: CopySource };
  [analyticsEvents.termOpened]: TrackedTerm & { trigger: TermOpenTrigger };
  [analyticsEvents.sceneExamplePlayed]: {
    scene: RewardScene;
    device: SceneDevice;
    pass: ScenePass;
  };
  [analyticsEvents.sectionNavClicked]: {
    section_id: string;
    index: number;
    was_in_view: boolean;
  };
  [analyticsEvents.uiStyleSwitched]: {
    from_style: UiStyle;
    to_style: UiStyle;
    method: StyleSwitchMethod;
    steps: number;
  };
};
