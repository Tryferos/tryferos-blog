import type { ReactNode } from 'react';

type Props = { children: ReactNode };

export function PhoneScreen({ children }: Props) {
  return (
    <div
      data-part="phone"
      className="absolute top-6 left-60 h-84 w-40 rounded-3xl bg-foreground p-1 shadow-lg"
    >
      <div className="relative size-full overflow-hidden rounded-2xl bg-background">
        <div className="flex h-5 items-center justify-between px-4 text-3xs font-semibold">
          <span>9:41</span>
          <span className="h-1.5 w-3 rounded-xs border border-foreground/60" />
        </div>
        <div className="absolute inset-x-0 top-5 bottom-0">{children}</div>
      </div>
    </div>
  );
}
