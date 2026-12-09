export type Particle = {
  id: number;
  x: number;
  y: number;
  scale: number;
  tone: string;
  duration: number;
};

export type Burst = { id: number; particles: Particle[] };
