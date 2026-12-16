import type { playbackStatuses } from '@/data/playback.statuses';
import type { sceneDevices, scenePasses } from '@/data/scene.devices';

export type PlaybackStatus = keyof typeof playbackStatuses;

export type SceneDevice = (typeof sceneDevices)[number]['slug'];

export type ScenePass = (typeof scenePasses)[number]['slug'];

export type OrderItem = {
  name: string;
  detail: string;
  price: string;
  tone: string;
};

export type PayBeats = { press: number; check: number };

export type SceneSound = 'orderSuccess' | 'confetti' | 'confettiPop';

export type SceneCue = { sound: SceneSound; at: number };

export type RewardTimelineOptions = { isMuted?: boolean; pass?: ScenePass };

export type CelebrationBeats = { check: number; confetti: number };

export type PromptKeyword = { word: string; instead?: string; effect: string };
