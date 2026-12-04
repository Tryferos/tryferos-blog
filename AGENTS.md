<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Commits

Commit on `main` as `<type>: <Imperative summary>`, one concern per commit, never "and" in the message. Types: `feat`, `fix`, `refactor` (no behaviour change), `deps`, `chore` (docs, config, tooling). If you need to use "and" for the commit summary, split it between more commits.

## Checks

Run `bun check`, then `bun run build`. Fix findings in the code, never by disabling rules, raising limits or ignoring Knip. There are no tests.

## Packages

- Use bun. Add packages with `bun add`.
- Before writing a lot of complex code, research libraries and tools, then let the user choose with the trade-offs.

## Code

- When building new components, always try to use components/ui first, if they do not fit the style extend them (size, variants). Then look at components/shared, if it can be used. If you are building something new, build it at the place you are working on (e.g. feature) if this component will be shared across many features make it shared.
- No comments unless necessary. Make the code clearer instead.
- Name a concern subfolder inside a kind folder after what the reader sees, like `components/site-header/`. Files for the same thing the reader sees belong in it even when they do not import each other.
- `src/components/ui/` holds only shadcn components, in PascalCase files that each export one compound component built with `Object.assign` (`<Dialog.Content>`, `<Command.Item>`). Rewrite what `shadcn add` generates into that shape. Every other app-wide component goes in `src/components/shared/`.
- Each screen lives in `src/features/<name>/`, whose `index.tsx` exports only `<Name>Screen`. A part of a screen with its own components can be a sub-feature in `src/features/<name>/<name>.<part>/`, whose `index.tsx` exports only `<Name><Part>`, like `article.sidebar/` exporting `ArticleSidebar`. Routes in `src/app/` handle params and metadata, then render the screen.
- Keep data, hooks, lib and components in the feature or sub-feature that uses them. Move a file up only when something outside needs it, and only to the closest parent of everything that uses it.
- Name conditions and compared strings: `const isDraft = article.status === statuses.draft`, not `article.status === 'draft'` inline.
- Environment variables never get default values.
- Animations take their values from `src/data/motion.tokens.ts`. Add a token there rather than an inline duration, delay or offset.
- Do not use border-b or border-t as a means of separating sections, use Separator.tsx instead,

### Model Convention

In TypeScript, compute any result derived from two or more fields in a model, with the data as the first argument: `topicModel.articleHref(topic, article)`, not `` `/${topic.slug}/${article.slug}` ``.

## AGENTS.md files

Write only what no check verifies. When a rule can be checked, add the check instead.

<!-- convex-ai-start -->

This project uses [Convex](https://convex.dev) as its backend.

When working on Convex code, **always read
`convex/_generated/ai/guidelines.md` first** for important guidelines on
how to correctly use Convex APIs and patterns. The file contains rules that
override what you may have learned about Convex from training data.

Convex agent skills for common tasks can be installed by running
`npx convex ai-files install`.

<!-- convex-ai-end -->
