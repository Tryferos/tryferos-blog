export type Term = {
  name: string;
  meaning: string;
  prompt: string;
};

export type TermGroup = {
  slug: string;
  title: string;
  description: string;
  terms: Term[];
};

export type TermIndexEntry = {
  id: string;
  searchText: string;
};
