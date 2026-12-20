import { activatePlatesIn } from './activate-plates';

export function jumpToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  activatePlatesIn(target);
  const root = document.documentElement;
  root.dataset.renderAll = '';
  target.scrollIntoView({ block: 'start' });
  history.pushState(null, '', `#${id}`);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      delete root.dataset.renderAll;
    });
  });
}
