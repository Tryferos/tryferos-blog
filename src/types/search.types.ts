import type { ReactNode } from 'react';

export type SearchLink = { href: string };

export type SearchGroupOf<Link extends SearchLink> = {
  title: string;
  links: Link[];
};

export type SearchScope<Link extends SearchLink> = {
  title: string;
  groups: SearchGroupOf<Link>[];
};

export type SearchWider = { scopeTitle: string; onSearchAll: () => void };

export type SearchCopy = {
  title: string;
  description: string;
  placeholder: string;
  noun: { one: string; many: string };
};

export type SearchResultProps<Link extends SearchLink> = {
  group: SearchGroupOf<Link>;
  link: Link;
  search: string;
  onSelect: (href: string) => void;
};

export type SearchPreviewProps<Link extends SearchLink> = {
  group: SearchGroupOf<Link>;
  link: Link;
  onNavigate: () => void;
};

export type SearchRenderers<Link extends SearchLink> = {
  renderResult: (props: SearchResultProps<Link>) => ReactNode;
  renderPreview: (props: SearchPreviewProps<Link>) => ReactNode;
};

export type SearchControls = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (href: string) => void;
};

export type SearchMatch<Link extends SearchLink> = {
  group: SearchGroupOf<Link>;
  link: Link;
};

export type IndexedSearchEntry<Link extends SearchLink> = {
  link: Link;
  searchText: string;
};

export type IndexedSearchGroup<Link extends SearchLink> = {
  group: SearchGroupOf<Link>;
  entries: IndexedSearchEntry<Link>[];
};

export type FilteredSearch<Link extends SearchLink> = {
  groups: SearchGroupOf<Link>[];
  entryByHref: Map<string, SearchMatch<Link>>;
  firstHref: string;
  totalCount: number;
};
