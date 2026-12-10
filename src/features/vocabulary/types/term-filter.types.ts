export type TermFilterState = {
  query: string;
  setQuery: (query: string) => void;
  groupSlug: string | null;
  toggleGroup: (groupSlug: string) => void;
  visibleIds: Set<string>;
  totalCount: number;
};
