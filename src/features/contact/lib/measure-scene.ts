import { helperStage, sheet } from '@/data/letter-helper.geometry';
import { letterMotion } from '@/data/letter.motion';
import type { Point, SceneMeasurements } from '../types/letter-scene.types';
import { part } from './scene-timeline/part';

const middle = 0.5;

export function centerOf(root: Element, name: string): Point | null {
  const target = root.querySelector(part(name));
  const scene = target?.closest(part('scene'));
  if (!target || !scene) return null;
  const center = centerPoint(target.getBoundingClientRect());
  const bounds = scene.getBoundingClientRect();
  return { x: center.x - bounds.left, y: center.y - bounds.top };
}

export function measureScene(root: Element): SceneMeasurements | null {
  const scene = root.querySelector(part('scene'));
  const panel = root.querySelector(part('panel'));
  const stage = root.querySelector<HTMLElement>(part('stage'));
  const panelCenter = centerOf(root, 'panel');
  const sealCenter = centerOf(root, 'seal');
  if (!scene || !panel || !stage || !panelCenter || !sealCenter) return null;

  const sceneTop = scene.getBoundingClientRect().top;
  const panelBounds = panel.getBoundingClientRect();
  const viewport = { width: window.innerWidth, height: window.innerHeight };
  const centerPixels = viewport.height * middle - centerPoint(panelBounds).y;

  const unitPixels = stage.offsetWidth / helperStage.units;
  const paperPixels = helperStage.paperLength * unitPixels;
  const sinkPixels = helperStage.sinkUnits * unitPixels;

  return {
    tuckPixels: panelBounds.top - sceneTop + letterMotion.tuckInsetPixels,
    centerPixels,
    sealCenter: { x: sealCenter.x, y: sealCenter.y + centerPixels },
    helper: {
      unitPixels,
      sinkPixels,
      envelopeScale: paperPixels / panelBounds.width,
      paperCenter: {
        x: panelCenter.x,
        y: panelCenter.y + centerPixels + sinkPixels,
      },
    },
    flight: {
      viewport,
      paperWidth: (paperPixels * sheet.width) / sheet.height,
    },
  };
}

function centerPoint(bounds: DOMRect): Point {
  return {
    x: bounds.left + bounds.width * middle,
    y: bounds.top + bounds.height * middle,
  };
}
