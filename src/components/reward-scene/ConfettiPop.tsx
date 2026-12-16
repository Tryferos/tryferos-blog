import { cn } from 'cn';
import { confettiPopPieces } from '@/lib/confetti-pop';

const colors = [
  'bg-chart-1',
  'bg-chart-2',
  'bg-chart-3',
  'bg-chart-4',
  'bg-chart-5',
  'bg-reward-success',
];

export function ConfettiPop() {
  return (
    <div className="pointer-events-none absolute top-1/3 left-1/2">
      {confettiPopPieces.map(index => (
        <span
          key={index}
          data-confetti-pop={index}
          className={cn(
            'absolute h-2 w-1 rounded-xs opacity-0',
            colors[index % colors.length],
          )}
        />
      ))}
    </div>
  );
}
