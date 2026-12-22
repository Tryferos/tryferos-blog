import { useSyncExternalStore } from 'react';

import type { Section } from '@/types/content.types';

const readingLineRatio = 0.3;
const percent = 100;
const belowReadingLine = `0px 0px -${String((1 - readingLineRatio) * percent)}% 0px`;

export function useActiveSection(sections: Section[]) {
  return useSyncExternalStore(
    onChange => observeHeadings(sections, onChange),
    () => activeSectionId(sections),
    () => sections[0]?.id,
  );
}

function observeHeadings(sections: Section[], onChange: () => void) {
  const observer = new IntersectionObserver(onChange, {
    rootMargin: belowReadingLine,
  });
  for (const { id } of sections) {
    const heading = document.getElementById(id);
    if (heading) observer.observe(heading);
  }
  return () => {
    observer.disconnect();
  };
}

function activeSectionId(sections: Section[]) {
  const readingLine = window.innerHeight * readingLineRatio;
  const passed = sections.filter(({ id }) => {
    const heading = document.getElementById(id);
    return (
      heading !== null && heading.getBoundingClientRect().top <= readingLine
    );
  });
  return passed.at(-1)?.id ?? sections[0]?.id;
}
