type Props = { text: string; search: string };

export function HighlightedText({ text, search }: Props) {
  const query = search.trim().toLowerCase();
  const start = text.toLowerCase().indexOf(query);
  const hasMatch = query !== '' && start >= 0;
  if (!hasMatch) return text;
  const end = start + query.length;
  return (
    <>
      {text.slice(0, start)}
      <mark className="rounded-sm bg-highlight px-px text-inherit">
        {text.slice(start, end)}
      </mark>
      {text.slice(end)}
    </>
  );
}
