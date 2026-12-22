'use client';

import * as React from 'react';
import { Command as CommandPrimitive } from 'cmdk';
import { cn } from 'cn';

import { Dialog } from '@/components/ui/Dialog';
import { InputGroup } from '@/components/ui/InputGroup';
import { IconCheck, IconSearch } from '@tabler/icons-react';

function CommandRoot({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof CommandPrimitive> & {
  variant?: 'default' | 'bare';
}) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        'flex size-full flex-col text-popover-foreground',
        variant === 'default' && 'overflow-hidden rounded-xl! bg-popover p-1',
        variant === 'bare' && 'min-h-0 flex-1 gap-3',
        className,
      )}
      {...props}
    />
  );
}

function CommandDialog({
  title = 'Command Palette',
  description = 'Search for a command to run...',
  children,
  className,
  showCloseButton = false,
  variant = 'default',
  ...props
}: Omit<React.ComponentProps<typeof Dialog>, 'children'> & {
  title?: string;
  description?: string;
  className?: string;
  showCloseButton?: boolean;
  children: React.ReactNode;
  variant?: 'default' | 'search';
}) {
  return (
    <Dialog {...props}>
      <Dialog.Header className="sr-only">
        <Dialog.Title>{title}</Dialog.Title>
        <Dialog.Description>{description}</Dialog.Description>
      </Dialog.Header>
      <Dialog.Content
        className={cn(
          'top-1/3 translate-y-0 p-3',
          variant === 'search' &&
            'flex h-160 md:top-1/2 md:-translate-y-1/2 max-h-[calc(100dvh-8rem)] flex-col gap-0 sm:max-w-4xl max-md:top-12 max-md:bottom-0 max-md:h-auto max-md:max-h-none max-md:max-w-full max-md:rounded-b-none',
          className,
        )}
        showCloseButton={showCloseButton}
      >
        {children}
      </Dialog.Content>
    </Dialog>
  );
}

function CommandInput({
  className,
  variant = 'default',
  startContent,
  endContent,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input> & {
  variant?: 'default' | 'bare';
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
}) {
  if (variant === 'bare') {
    return (
      <div
        data-slot="command-input-wrapper"
        className="tactile-well flex h-12 min-w-0 flex-1 items-center gap-3 rounded-xl px-4"
      >
        <IconSearch className="size-5 shrink-0 text-muted-foreground" />
        {startContent}
        <CommandPrimitive.Input
          data-slot="command-input"
          className={cn(
            'h-full w-full min-w-0 bg-transparent text-base outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50',
            className,
          )}
          {...props}
        />
        {endContent}
      </div>
    );
  }
  return (
    <div data-slot="command-input-wrapper" className="p-1 pb-0">
      <InputGroup className="h-8! rounded-lg! border-input/30 bg-input/30 shadow-none! *:data-[slot=input-group-addon]:pl-2!">
        <CommandPrimitive.Input
          data-slot="command-input"
          className={cn(
            'w-full text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50',
            className,
          )}
          {...props}
        />
        <InputGroup.Addon>
          <IconSearch className="size-4 shrink-0 opacity-50" />
        </InputGroup.Addon>
      </InputGroup>
    </div>
  );
}

function CommandList({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List> & {
  variant?: 'default' | 'pane';
}) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        'outline-none',
        variant === 'default' &&
          'max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto',
        variant === 'pane' && 'min-w-0 p-2',
        className,
      )}
      {...props}
    />
  );
}

function CommandEmpty({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty> & {
  variant?: 'default' | 'bare';
}) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn(
        'text-center text-sm',
        variant === 'default' && 'py-6',
        variant === 'bare' && 'h-full',
        className,
      )}
      {...props}
    />
  );
}

function CommandGroup({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group> & {
  variant?: 'default' | 'strong';
}) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        'overflow-hidden p-1 text-foreground **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:text-muted-foreground',
        variant === 'default' && '**:[[cmdk-group-heading]]:font-medium',
        variant === 'strong' && '**:[[cmdk-group-heading]]:font-semibold',
        className,
      )}
      {...props}
    />
  );
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn('-mx-1 h-px bg-border', className)}
      {...props}
    />
  );
}

function CommandItem({
  className,
  children,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item> & {
  variant?: 'default' | 'card';
}) {
  const isCard = variant === 'card';
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "group/command-item relative flex cursor-pointer rounded-sm text-sm outline-hidden select-none in-data-[slot=dialog-content]:rounded-lg! data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        !isCard &&
          'items-center gap-2 px-2 py-1.5 data-selected:bg-muted data-selected:text-foreground data-selected:*:[svg]:text-foreground',
        isCard &&
          'flex-col items-stretch overflow-hidden data-selected:text-foreground max-md:tactile-cap max-md:mb-3 max-md:rounded-xl! md:data-selected:tactile-cap md:px-2.5 md:py-2',
        className,
      )}
      {...props}
    >
      {children}
      {!isCard && (
        <IconCheck className="ml-auto opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100" />
      )}
    </CommandPrimitive.Item>
  );
}

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        'ml-auto text-xs tracking-widest text-muted-foreground group-data-selected/command-item:text-foreground',
        className,
      )}
      {...props}
    />
  );
}

export const Command = Object.assign(CommandRoot, {
  Dialog: CommandDialog,
  Input: CommandInput,
  List: CommandList,
  Empty: CommandEmpty,
  Group: CommandGroup,
  Item: CommandItem,
  Shortcut: CommandShortcut,
  Separator: CommandSeparator,
});
