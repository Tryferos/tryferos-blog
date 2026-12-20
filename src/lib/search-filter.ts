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
  let firstHref = '';

  for (const { group, entries } of indexedGroups) {
    const matchedLinks = collectMatchedLinks(
      group,
      entries,
      query,
      entryByHref,
    );
    const hasMatches = matchedLinks.length > 0;
    if (!hasMatches) continue;
    matchedGroups.push({ title: group.title, links: matchedLinks });
    const hasFirstHref = firstHref !== '';
    const firstMatch = matchedLinks[0];
    if (!hasFirstHref && firstMatch !== undefined) firstHref = firstMatch.href;
  }

  return {
    groups: matchedGroups,
    entryByHref,
    firstHref,
    totalCount: entryByHref.size,
  };
}

function collectMatchedLinks<Link extends SearchLink>(
  group: SearchGroupOf<Link>,
  entries: IndexedSearchEntry<Link>[],
  query: string,
  entryByHref: Map<string, SearchMatch<Link>>,
): Link[] {
  const isAllMatch = query === '';
  const matchedLinks: Link[] = [];
  for (const entry of entries) {
    const isMatch = isAllMatch || entry.searchText.includes(query);
    if (!isMatch) continue;
    matchedLinks.push(entry.link);
    entryByHref.set(entry.link.href, { group, link: entry.link });
  }
  return matchedLinks;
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
