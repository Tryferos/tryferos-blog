const deferredSectionAttribute = 'data-deferred-plates';

export function activatePlatesIn(root: ParentNode) {
  for (const element of root.querySelectorAll('use[data-plate-href]')) {
    const href = element.getAttribute('data-plate-href');
    if (href === null) continue;
    element.setAttribute('href', href);
    element.removeAttribute('data-plate-href');
  }
  const isElement = root instanceof Element;
  if (isElement) root.removeAttribute(deferredSectionAttribute);
  for (const section of root.querySelectorAll(
    `[${deferredSectionAttribute}]`,
  )) {
    section.removeAttribute(deferredSectionAttribute);
  }
}
