import { Children, isValidElement, type ReactNode } from 'react';

export function nodeText(node: ReactNode): string {
  return Children.toArray(node)
    .map(child => {
      const isText = typeof child === 'string' || typeof child === 'number';
      if (isText) {
        return String(child);
      }
      if (isValidElement<{ children?: ReactNode }>(child)) {
        return nodeText(child.props.children);
      }
      return '';
    })
    .join('');
}
