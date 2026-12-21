'use client';

import * as React from 'react';
import { ScrollArea as ScrollAreaPrimitive } from '@base-ui/react/scroll-area';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';

const scrollBarVariants = cva(
  'flex touch-none transition-[opacity,color] select-none data-horizontal:h-1.5 data-horizontal:flex-col data-vertical:h-full data-vertical:w-1.5',
  {
    variants: {
      visibility: {
        always: '',
        hover: 'opacity-0 data-hovering:opacity-100 data-scrolling:opacity-100',
      },
    },
    defaultVariants: { visibility: 'always' },
  },
);

type ScrollBarVisibility = VariantProps<typeof scrollBarVariants>['visibility'];

function ScrollAreaRoot({
  className,
  children,
  scrollBarVisibility,
  ...props
}: ScrollAreaPrimitive.Root.Props & {
  scrollBarVisibility?: ScrollBarVisibility;
}) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn('relative flex flex-col overflow-hidden', className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className="size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1"
      >
        <ScrollAreaPrimitive.Content
          data-slot="scroll-area-content"
          className="min-w-0!"
        >
          {children}
        </ScrollAreaPrimitive.Content>
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar visibility={scrollBarVisibility} />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

function ScrollBar({
  className,
  orientation = 'vertical',
  visibility,
  ...props
}: ScrollAreaPrimitive.Scrollbar.Props & { visibility?: ScrollBarVisibility }) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(scrollBarVariants({ visibility }), className)}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className="relative flex-1 rounded-full bg-scrollbar"
      />
    </ScrollAreaPrimitive.Scrollbar>
  );
}

export const ScrollArea = Object.assign(ScrollAreaRoot, {
  ScrollBar,
});
