'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

import { Column } from '@/components/shared/Column';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Grid } from '@/components/shared/Grid';
import { PageBreadcrumb } from '@/components/shared/PageBreadcrumb';
import { Reveal } from '@/components/shared/Reveal';
import { Spacer } from '@/components/shared/Spacer';
import { ScrollArea } from '@/components/ui/ScrollArea';
import { Tabs } from '@/components/ui/Tabs';
import { playSound } from '@/lib/sounds';
import type { UiStyleTab } from '@/types/vocabulary.types';

import { BackToSectionLink } from '../BackToSectionLink.shared';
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
  const tabListRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    revealActiveTab(tabListRef.current);
  }, []);
  const selectTab = (value: unknown) => {
    const tab = tabs.find(candidate => candidate.id === value);
    if (!tab) return;
    window.history.replaceState(null, '', tab.href);
    playSound('viewChanged');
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
        <Tabs value={active.id} onValueChange={selectTab}>
          <Column gap="md">
            <ScrollArea orientation="horizontal">
              <Tabs.List ref={tabListRef} className="flex">
                {tabs.map(tab => (
                  <Tabs.Trigger key={tab.id} value={tab.id}>
                    {tab.name}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
            </ScrollArea>
            {tabs.map(tab => (
              <Tabs.Content key={tab.id} value={tab.id}>
                <Grid gap="xl" className="sm:grid-cols-2">
                  <figure>
                    <Eyebrow>Now playing</Eyebrow>
                    <Spacer size="sm" />
                    <UiStyleExample
                      uiStyle={tab.uiStyle}
                      description={tab.description}
                    />
                  </figure>
                </Grid>
              </Tabs.Content>
            ))}
          </Column>
        </Tabs>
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

function revealActiveTab(tabList: HTMLElement | null) {
  if (!tabList) return;
  const viewport = tabList.closest('[data-slot="scroll-area-viewport"]');
  const activeTab = tabList.querySelector<HTMLElement>('[data-active]');
  if (!viewport || !activeTab) return;
  viewport.scrollLeft = activeTab.offsetLeft - tabList.offsetLeft;
}
