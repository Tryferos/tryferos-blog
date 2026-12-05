import {
  Children,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from 'react';

import { TabSwitch } from './TabSwitch';

type Props = { children: ReactNode };

export function CodeTabs({ children }: Props) {
  const tabs = Children.toArray(children)
    .filter(isCodeTab)
    .map(({ props }) => ({
      label: props.label,
      icon: props.icon,
      content: props.children,
    }));

  return <TabSwitch tabs={tabs} />;
}

type TabProps = { label: string; icon: ReactNode; children: ReactNode };

type ElementProps = { label?: unknown };

function isCodeTab(
  child: ReturnType<typeof Children.toArray>[number],
): child is ReactElement<TabProps> {
  return (
    isValidElement<ElementProps>(child) && typeof child.props.label === 'string'
  );
}
