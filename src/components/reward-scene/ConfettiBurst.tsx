import { cn } from 'cn';
import { confettiPieces } from '@/lib/confetti-burst';

const shapes = [
  'h-1.5 w-0.5 rounded-xs',
  'size-1 rounded-full',
  'h-1 w-1.5 rounded-xs',
];

const colors = [
  'bg-chart-1',
  'bg-chart-2',
  'bg-chart-3',
  'bg-chart-4',
  'bg-chart-5',
  'bg-reward-success',
];

export function ConfettiBurst() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {confettiPieces.map(index => (
        <span
          key={index}
          data-confetti={index}
          className={cn(
            'absolute -top-1 left-0 opacity-0',
            shapes[index % shapes.length],
            colors[index % colors.length],
          )}
        />
      ))}
    </div>
  );
}
