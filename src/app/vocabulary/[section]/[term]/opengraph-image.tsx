import { ImageResponse } from 'next/og';
import { notFound } from 'next/navigation';

import { siteName } from '@/data/site.config';
import { sectionTermGroups } from '@/data/vocabulary/section.term-groups';
import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import * as termModel from '@/models/term.model';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';

export default async function TermOpenGraphImage({
  params,
}: {
  params: PageProps<'/vocabulary/[section]/[term]'>['params'];
}) {
  const { section: sectionSlug, term: termId } = await params;
  const section = vocabularySectionModel.find(vocabularySections, sectionSlug);
  if (!section) notFound();
  const match = termModel.find(sectionTermGroups[section.slug], termId);
  if (!match) notFound();

  // Satori renders this without CSS: it reads only `tw` with default Tailwind
  // values, so theme tokens are unavailable and colors mirror colors.css.
  return new ImageResponse(
    <div tw="flex h-full w-full flex-col justify-between bg-[#fbf9f6] p-20 text-[#2b2622]">
      <div tw="flex items-center text-[36px] text-[#7a736c]">
        <div tw="flex rounded-2xl bg-[#b94769] text-[#fbf9f6]">
          <svg width="64" height="64" viewBox="0 0 32 32">
            <path
              d="M14.7 8.75v10.2q0 3.8 3.8 3.8h2.15M10.85 13h9.35"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div tw="pl-6">{`${siteName} · ${section.title}`}</div>
      </div>
      <div tw="flex flex-col">
        <div tw="text-[32px] text-[#b94769]">{match.group.title}</div>
        <div tw="h-4" />
        <div tw="text-[96px] font-bold leading-none tracking-tight">
          {match.term.name}
        </div>
        <div tw="h-8" />
        <div tw="text-[38px] leading-snug text-[#7a736c]">
          {match.term.meaning}
        </div>
      </div>
    </div>,
  );
}
