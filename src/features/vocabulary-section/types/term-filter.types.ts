export type TermFilterState = {
  query: string;
  setQuery: (query: string) => void;
  visibleIds: Set<string>;
  totalCount: number;
};
