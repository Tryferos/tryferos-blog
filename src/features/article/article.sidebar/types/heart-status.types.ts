import type { heartStatuses } from '../data/heart.statuses';

export type HeartStatus = (typeof heartStatuses)[keyof typeof heartStatuses];
