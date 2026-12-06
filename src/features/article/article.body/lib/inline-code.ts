const codeSpan = /(`[^`]+`)/;
const backtick = '`';

export function inlineCodeParts(text: string) {
  let start = 0;
  return text
    .split(codeSpan)
    .filter(Boolean)
    .map(part => {
      const isCode = part.startsWith(backtick) && part.endsWith(backtick);
      const parsed = { text: isCode ? part.slice(1, -1) : part, isCode, start };
      start += part.length;
      return parsed;
    });
}
