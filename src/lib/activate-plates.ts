export function activatePlatesIn(root: ParentNode) {
  const deferred = root.querySelectorAll('use[data-plate-href]');
  for (const element of deferred) {
    const href = element.getAttribute('data-plate-href');
    if (href === null) continue;
    element.setAttribute('href', href);
    element.removeAttribute('data-plate-href');
  }
  const isDeferredRoot =
    root instanceof Element && root.hasAttribute('data-deferred-plates');
  if (isDeferredRoot) {
    root.removeAttribute('data-deferred-plates');
  }
}
