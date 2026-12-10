export type Term = {
  name: string;
  meaning: string;
  prompt: string;
};

export type TermGroup = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  terms: Term[];
};

export type TermIndexEntry = {
  id: string;
  groupSlug: string;
  searchText: string;
};

export type MapGroup = {
  slug: string;
  shortTitle: string;
  termIds: string[];
};
