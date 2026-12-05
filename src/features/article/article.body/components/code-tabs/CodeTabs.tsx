import {
  Children,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from 'react';

import { codeTabLogos } from '../../data/code-tab.logos';

import { TabSwitch } from './TabSwitch';

type Props = { children: ReactNode };

export function CodeTabs({ children }: Props) {
  const tabs = Children.toArray(children)
    .filter(isCodeTab)
    .map(({ props }) => ({
      label: props.label,
      logo: codeTabLogos[props.logo],
      content: props.children,
    }));

  return <TabSwitch tabs={tabs} />;
}

type LogoName = keyof typeof codeTabLogos;

type TabProps = { label: string; logo: LogoName; children: ReactNode };

type ElementProps = { label?: unknown; logo?: unknown };

function isCodeTab(
  child: ReturnType<typeof Children.toArray>[number],
): child is ReactElement<TabProps> {
  return (
    isValidElement<ElementProps>(child) &&
    typeof child.props.label === 'string' &&
    isLogoName(child.props.logo)
  );
}

function isLogoName(name: unknown): name is LogoName {
  return typeof name === 'string' && Object.hasOwn(codeTabLogos, name);
}
