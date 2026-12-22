import type {
  FilteredSearch,
  IndexedSearchEntry,
  IndexedSearchGroup,
  SearchGroupOf,
  SearchLink,
  SearchMatch,
} from '@/types/search.types';

export function indexSearchGroups<Link extends SearchLink>(
  groups: SearchGroupOf<Link>[],
  getSearchText: (groupTitle: string, link: Link) => string,
): IndexedSearchGroup<Link>[] {
  return groups.map(group => ({
    group,
    entries: group.links.map(link => ({
      link,
      searchText: getSearchText(group.title, link).toLowerCase(),
    })),
  }));
}

export function filterSearchGroups<Link extends SearchLink>(
  indexedGroups: IndexedSearchGroup<Link>[],
  rawQuery: string,
): FilteredSearch<Link> {
  const query = rawQuery.trim().toLowerCase();
  const matchedGroups: SearchGroupOf<Link>[] = [];
  const entryByHref = new Map<string, SearchMatch<Link>>();

  for (const { group, entries } of indexedGroups) {
    const matchedLinks = matchLinks(entries, query);
    const hasMatches = matchedLinks.length > 0;
    if (!hasMatches) continue;
    matchedGroups.push({ title: group.title, links: matchedLinks });
    for (const link of matchedLinks) {
      entryByHref.set(link.href, { group, link });
    }
  }

  return {
    groups: matchedGroups,
    entryByHref,
    firstHref: matchedGroups[0]?.links[0]?.href ?? '',
    totalCount: entryByHref.size,
  };
}

function matchLinks<Link extends SearchLink>(
  entries: IndexedSearchEntry<Link>[],
  query: string,
): Link[] {
  return entries
    .filter(({ searchText }) => searchText.includes(query))
    .map(({ link }) => link);
}

export function sliceSearchGroups<Link extends SearchLink>(
  groups: SearchGroupOf<Link>[],
  limit: number,
): SearchGroupOf<Link>[] {
  const sliced: SearchGroupOf<Link>[] = [];
  let remaining = limit;
  for (const group of groups) {
    const isFull = remaining <= 0;
    if (isFull) break;
    const fitsWholeGroup = group.links.length <= remaining;
    if (fitsWholeGroup) {
      sliced.push(group);
      remaining -= group.links.length;
    } else {
      sliced.push({
        title: group.title,
        links: group.links.slice(0, remaining),
      });
      remaining = 0;
    }
  }
  return sliced;
}
