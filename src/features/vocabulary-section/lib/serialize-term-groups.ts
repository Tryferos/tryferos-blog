import { sectionTermGroups } from '@/data/vocabulary/section.term-groups';
import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import * as termModel from '@/models/term.model';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import type {
  Term,
  TermGroup,
  VocabularySection,
} from '@/types/vocabulary.types';

import { areaHeadings } from '../data/area.headings';
import type {
  SerializedTermGroup,
  SerializedTermItem,
} from '../types/serialized-term.types';

export function serializeTermGroups(
  section: VocabularySection,
  groups: TermGroup[],
): SerializedTermGroup[] {
  return groups.map(group => ({
    slug: group.slug,
    title: group.title,
    description: group.description,
    areaHeading: areaHeadings[group.slug],
    terms: group.terms.map(term => serializeTerm(section, group, term)),
  }));
}

function serializeTerm(
  section: VocabularySection,
  group: TermGroup,
  term: Term,
): SerializedTermItem {
  const id = termModel.id(group, term);
  const example = termModel.example(group, term);
  const breakdown = termModel.breakdown(group, term);
  const isBreakdown = breakdown !== undefined;
  const hasDetail = isBreakdown || example !== undefined;
  const exampleLabel =
    example !== undefined
      ? (example.linkLabel ?? `${String(example.shots.length)} examples`)
      : undefined;

  return {
    id,
    aliases: term.aliases,
    name: term.name,
    meaning: term.meaning,
    plateHref: termModel.plateHref(section, group, term),
    detailHref: hasDetail
      ? termModel.detailHref(section, group, term)
      : undefined,
    isBreakdown: isBreakdown || undefined,
    exampleLabel,
    scene: breakdown?.scene,
    related: resolveRelated(term.related),
  };
}

function resolveRelated(related: Term['related']) {
  if (related === undefined) return undefined;
  const section = vocabularySectionModel.find(
    vocabularySections,
    related.section,
  );
  const match = termModel.find(sectionTermGroups[related.section], related.id);
  const isMissing = !section || !match;
  if (isMissing) return undefined;
  const link = termModel.link(section, match.group, match.term);
  return { name: link.name, href: link.href };
}
