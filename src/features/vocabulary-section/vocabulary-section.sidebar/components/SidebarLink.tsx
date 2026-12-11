import type { MouseEvent } from 'react';

import { jumpToSection } from '../lib/jump-to-section';
import type { SidebarLinkItem } from '../types/sidebar-link.types';

type Props = { link: SidebarLinkItem; isActive: boolean };

export function SidebarLink({ link, isActive }: Props) {
  const hasCount = link.count !== undefined;

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    const isPlainClick =
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey;
    if (!isPlainClick) return;
    event.preventDefault();
    jumpToSection(link.id);
  }

  return (
    <a
      href={`#${link.id}`}
      onClick={onClick}
      aria-current={isActive ? 'location' : undefined}
      className="flex items-center gap-3 rounded-lg border border-transparent px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-muted hover:text-foreground current:border-primary/15 current:bg-primary/10 current:font-medium current:text-primary [&_svg]:size-4.5 [&_svg]:shrink-0"
    >
      {link.icon}
      <span className="flex-1 truncate">{link.title}</span>
      {hasCount && (
        <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground tabular-nums">
          {link.count}
        </span>
      )}
    </a>
  );
}
