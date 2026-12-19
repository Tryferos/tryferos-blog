'use client';

import { usePathname } from 'next/navigation';

import { Eyebrow } from '@/components/shared/Eyebrow';
import { Grid } from '@/components/shared/Grid';
import { PageBreadcrumb } from '@/components/shared/PageBreadcrumb';
import { Reveal } from '@/components/shared/Reveal';
import { Spacer } from '@/components/shared/Spacer';
import type { UiStyleTab } from '@/types/vocabulary.types';

import { BackToSectionLink } from '@/components/shared/BackToSectionLink';
import { StyleDial } from './StyleDial';
import { UiStyleExample } from './UiStyleExample';

type Props = {
  crumbs: { href: string; label: string }[];
  sectionTitle: string;
  tabs: UiStyleTab[];
  initialTab: UiStyleTab;
};

export function UiStyleExplorer({
  crumbs,
  sectionTitle,
  tabs,
  initialTab,
}: Props) {
  const pathname = usePathname();
  const active = tabs.find(tab => tab.href === pathname) ?? initialTab;
  const selectTab = (index: number) => {
    const tab = tabs[index];
    if (tab) window.history.replaceState(null, '', tab.href);
  };

  return (
    <>
      <PageBreadcrumb crumbs={crumbs} current={active.name} />
      <Spacer size="lg" />
      <Reveal part="header" className="max-w-2xl">
        <h1 className="text-4xl/tight font-semibold text-balance sm:text-5xl/tight">
          {active.name}
        </h1>
        <Spacer size="md" />
        <p className="text-lg leading-relaxed text-prose">{active.meaning}</p>
      </Reveal>
      <Spacer size="xl" />
      <Reveal part="section" position={0}>
        <Grid gap="xl" className="items-center lg:grid-cols-2">
          <figure>
            <Eyebrow>Now playing</Eyebrow>
            <Spacer size="sm" />
            <UiStyleExample uiStyle={active.uiStyle} />
          </figure>
          <div className="grid place-items-center max-lg:order-first">
            <StyleDial
              styles={tabs.map(tab => tab.uiStyle)}
              activeIndex={tabs.indexOf(active)}
              onSelect={selectTab}
            />
          </div>
        </Grid>
      </Reveal>
      <Spacer size="xl" />
      <Reveal part="section" position={1}>
        <BackToSectionLink
          href={active.sectionHref}
          sectionTitle={sectionTitle}
        />
      </Reveal>
    </>
  );
}
