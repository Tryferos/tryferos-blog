import * as React from 'react';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';

import { Separator } from '@/components/ui/Separator';

function ItemGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      role="list"
      data-slot="item-group"
      className={cn(
        'group/item-group flex w-full flex-col gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2',
        className,
      )}
      {...props}
    />
  );
}

function ItemSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn('my-2', className)}
      {...props}
    />
  );
}

const itemVariants = cva(
  'group/item flex w-full flex-wrap items-center rounded-lg border text-sm transition-colors duration-100 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [a]:transition-colors [a]:hover:bg-muted',
  {
    variants: {
      variant: {
        default: 'border-transparent',
        outline: 'cursor-pointer border-border hover:bg-muted',
        muted: 'cursor-pointer border-transparent bg-muted/50 hover:bg-muted',
        ghost: 'cursor-pointer border-transparent hover:bg-muted/75',
        accent:
          'cursor-pointer rounded-none border-0 border-l-2 border-l-(--item-accent) hover:bg-muted',
        plain: 'border-transparent [a]:hover:bg-transparent',
      },
      size: {
        default: 'gap-2.5 px-3 py-2.5',
        sm: 'gap-2.5 px-3 py-2.5',
        xs: 'gap-2 px-2.5 py-2 in-data-[slot=dropdown-menu-content]:p-0',
        flush: 'gap-x-4 gap-y-1.5 p-0',
        thumbnail: 'gap-x-6 gap-y-4 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

function ItemRoot({
  className,
  variant = 'default',
  size = 'default',
  render,
  ...props
}: useRender.ComponentProps<'div'> & VariantProps<typeof itemVariants>) {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn(itemVariants({ variant, size, className })),
      },
      props,
    ),
    render,
    state: {
      slot: 'item',
      variant,
      size,
    },
  });
}

const itemMediaVariants = cva(
  'flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none',
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        icon: "[&_svg:not([class*='size-'])]:size-4",
        image:
          'size-10 overflow-hidden rounded-sm group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 [&_img]:size-full [&_img]:object-cover',
        thumbnail:
          'w-full overflow-hidden rounded-lg sm:w-60 [&_img]:aspect-3/2 [&_img]:w-full [&_img]:object-cover',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

function ItemMedia({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof itemMediaVariants>) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(itemMediaVariants({ variant, className }))}
      {...props}
    />
  );
}

function ItemContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="item-content"
      className={cn(
        'flex flex-1 flex-col gap-1 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none',
        className,
      )}
      {...props}
    />
  );
}

const itemTitleVariants = cva(
  'flex w-fit items-center gap-2 leading-snug font-medium underline-offset-4',
  {
    variants: {
      size: {
        default: 'line-clamp-1 text-sm',
        sm: 'font-header text-sm group-hover/item:underline',
        md: 'font-header text-base group-hover/item:underline',
        'md-static': 'font-header text-base',
        lg: 'font-header text-lg group-hover/item:underline',
        'lg-static': 'font-header text-lg',
        xl: 'font-header text-xl font-semibold group-hover/item:underline',
        'xl-static': 'font-header text-xl font-semibold',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  },
);

function ItemTitle({
  className,
  size = 'default',
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof itemTitleVariants>) {
  return (
    <div
      data-slot="item-title"
      className={cn(itemTitleVariants({ size, className }))}
      {...props}
    />
  );
}

const itemDescriptionVariants = cva(
  'text-left font-normal [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
  {
    variants: {
      variant: {
        default:
          'line-clamp-2 text-sm leading-normal text-muted-foreground group-data-[size=xs]/item:text-xs',
        detail: 'text-sm leading-normal text-muted-foreground',
        prose: 'text-base leading-relaxed text-prose',
        lead: 'line-clamp-2 text-base leading-normal text-muted-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

function ItemDescription({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'p'> & VariantProps<typeof itemDescriptionVariants>) {
  return (
    <p
      data-slot="item-description"
      className={cn(itemDescriptionVariants({ variant, className }))}
      {...props}
    />
  );
}

function ItemActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="item-actions"
      className={cn('flex items-center gap-2', className)}
      {...props}
    />
  );
}

function ItemHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="item-header"
      className={cn(
        'flex basis-full items-center justify-between gap-2',
        className,
      )}
      {...props}
    />
  );
}

function ItemFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="item-footer"
      className={cn(
        'flex basis-full items-center justify-between gap-2',
        className,
      )}
      {...props}
    />
  );
}

export const Item = Object.assign(ItemRoot, {
  Media: ItemMedia,
  Content: ItemContent,
  Actions: ItemActions,
  Group: ItemGroup,
  Separator: ItemSeparator,
  Title: ItemTitle,
  Description: ItemDescription,
  Header: ItemHeader,
  Footer: ItemFooter,
});
