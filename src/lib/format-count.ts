const pluralRules = new Intl.PluralRules('en');
const pluralCategories = { one: 'one' } as const;

export function formatCount(count: number, noun: string) {
  const isSingular = pluralRules.select(count) === pluralCategories.one;
  return `${String(count)} ${isSingular ? noun : `${noun}s`}`;
}
