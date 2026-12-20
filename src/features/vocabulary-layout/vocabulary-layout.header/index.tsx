import { SiteHeader } from '@/components/site-header/SiteHeader.shared';
import { TermSearch } from '@/components/site-header/TermSearch';
import { vocabularyHref } from '@/data/vocabulary.config';

export function VocabularyLayoutHeader() {
  return <SiteHeader homeHref={vocabularyHref} search={<TermSearch />} />;
}
