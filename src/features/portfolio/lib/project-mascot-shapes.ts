import {
  bookGeometry,
  braceGeometry,
  burrGeometry,
  mascotCenterX,
  mascotWidth,
} from '../data/project-mascot.geometry';
import type {
  ArmPose,
  BracePose,
  Curve,
  EyeShape,
  Point,
} from '../types/project-mascot.types';

const decimals = 2;
const at = (...values: number[]) =>
  values.map(value => value.toFixed(decimals)).join(' ');
const mirror = (x: number) => mascotWidth - x;
const mirrorPoint = ({ x, y }: Point) => ({ x: mirror(x), y });

function curveCommand({ controls, end }: Curve) {
  const command = controls.length === 1 ? 'Q' : 'C';
  const points = [...controls, end].flatMap(({ x, y }) => [x, y]);
  return `${command}${at(...points)}`;
}

const lineTo = (end: Point): Curve => ({ controls: [end], end });

function symmetricPath(start: Point, rightSide: Curve[]) {
  const leftSide = rightSide
    .map(({ controls }, index) => ({
      controls: controls.map(mirrorPoint).toReversed(),
      end: mirrorPoint(rightSide[index - 1]?.end ?? start),
    }))
    .toReversed();
  const curves = [...rightSide, ...leftSide].map(curveCommand).join('');
  return `M${at(start.x, start.y)}${curves}Z`;
}

export function bracePath({ reach, drop }: BracePose) {
  const { top, bottom, wall, shoulder, hipY } = braceGeometry;
  const { nibHalfHeight, nibNeck, tipHalfHeight, tipBulge } = braceGeometry;
  const tipX = wall + reach;
  const tipY = braceGeometry.nibY + drop;
  return symmetricPath({ x: mascotCenterX, y: top }, [
    lineTo({ x: shoulder.x, y: top }),
    { controls: [{ x: wall, y: top }], end: { x: wall, y: shoulder.y } },
    lineTo({ x: wall, y: tipY - nibHalfHeight }),
    {
      controls: [{ x: wall, y: tipY - nibNeck }],
      end: { x: tipX, y: tipY - tipHalfHeight },
    },
    {
      controls: [{ x: tipX + tipBulge, y: tipY }],
      end: { x: tipX, y: tipY + tipHalfHeight },
    },
    {
      controls: [{ x: wall, y: tipY + nibNeck }],
      end: { x: wall, y: tipY + nibHalfHeight },
    },
    lineTo({ x: wall, y: hipY }),
    { controls: [{ x: wall, y: bottom }], end: { x: shoulder.x, y: bottom } },
    lineTo({ x: mascotCenterX, y: bottom }),
  ]);
}

export function bookPath(lift: number) {
  const { spine, fold, crown, page, edgeTuck } = bookGeometry;
  const top = page.top - lift;
  const bottom = page.bottom - lift;
  const edge = page.edge - Math.abs(lift) * edgeTuck;
  const cornerX = edge - page.corner;
  return symmetricPath({ x: mascotCenterX, y: spine.top }, [
    {
      controls: [
        { x: fold.x, y: fold.top },
        { x: crown.x, y: crown.top - lift },
      ],
      end: { x: cornerX, y: top },
    },
    {
      controls: [{ x: edge, y: top }],
      end: { x: edge, y: top + page.corner },
    },
    lineTo({ x: edge, y: bottom - page.corner }),
    { controls: [{ x: edge, y: bottom }], end: { x: cornerX, y: bottom } },
    {
      controls: [
        { x: crown.x, y: crown.bottom - lift },
        { x: fold.x, y: fold.bottom },
      ],
      end: { x: mascotCenterX, y: spine.bottom },
    },
  ]);
}

const fullTurn = 360;
const halfTurn = 180;

function polar(radius: number, degrees: number): Point {
  const radians = (degrees * Math.PI) / halfTurn;
  return {
    x: burrGeometry.center.x + Math.sin(radians) * radius,
    y: burrGeometry.center.y - Math.cos(radians) * radius,
  };
}

const blend = (from: Point, to: Point, amount: number) => ({
  x: from.x + (to.x - from.x) * amount,
  y: from.y + (to.y - from.y) * amount,
});

export function burrPath(spikiness: number) {
  const { spikes, valleyRadius, tipRadius, tipSpread } = burrGeometry;
  const { tipPosition, smoothRadius, smoothHandle } = burrGeometry;
  const step = fullTurn / spikes;
  const toTip = step * tipPosition;
  const spread = step * tipSpread;
  const valley = (angle: number) =>
    blend(polar(smoothRadius, angle), polar(valleyRadius, angle), spikiness);
  const handle = (smoothAngle: number, spikeAngle: number) =>
    blend(
      polar(smoothHandle.radius, smoothAngle),
      polar(tipRadius, spikeAngle),
      spikiness,
    );

  const curves = Array.from({ length: spikes }, (_, index) => {
    const tip = index * step;
    const from = tip - toTip;
    const to = tip + toTip;
    return curveCommand({
      controls: [
        handle(from + smoothHandle.angle, tip - spread),
        handle(to - smoothHandle.angle, tip + spread),
      ],
      end: valley(to),
    });
  });
  const start = valley(-toTip);
  return `M${at(start.x, start.y)}${curves.join('')}Z`;
}

export function armPath(pose: ArmPose, isMirrored: boolean) {
  const x = (value: number) => (isMirrored ? mirror(value) : value);
  return `M${at(x(pose.rootX), pose.rootY)}Q${at(x(pose.bendX), pose.bendY, x(pose.tipX), pose.tipY)}`;
}

export function eyePath(center: Point, shape: EyeShape) {
  const { halfWidth, halfHeight, lift, sag } = shape;
  const baseY = center.y + sag;
  return `M${at(center.x - halfWidth, baseY - halfHeight)}Q${at(center.x, baseY - lift, center.x + halfWidth, baseY + halfHeight)}`;
}
