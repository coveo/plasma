---
name: plasma-pattern-docs
description: Add or update a Plasma pattern (an interaction pattern, a page template, or an experience) in both the LLM docs and Storybook, including its schematic wireframe demo. Use when the user says "add the <name> pattern", "document this pattern", "publish a pattern from the artifact", "add a wireframe to a pattern page", or when editing files in packages/llms/src/patterns/ or packages/storybook/src/patterns/.
---

# Plasma pattern docs

A pattern describes how Plasma components work together to solve a recurring need. Its guidance has one source, the
spec, which agents read and the Storybook page renders. Each pattern ships as a spec and a page, plus a sidebar entry
and a changeset:

| Audience                      | File                                                              | Notes                                                                                              |
| ----------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Agents and the Storybook page | `packages/llms/src/patterns/<PascalName>.md`                      | The only place for guidance. Flat folder for every kind, read by the MCP `*_pattern` tools         |
| UX designers and developers   | `packages/storybook/src/patterns/<group-folder>/<PascalName>.mdx` | Renders the spec around the wireframe. Title `Patterns/<Group>/<Name>`, id `patterns-<kebab-name>` |
| Storybook sidebar order       | `packages/storybook/.storybook/preview.tsx`                       | Add the name to its group's list under `'Patterns'`                                                |
| Release notes                 | `.changeset/*.md`                                                 | `@coveord/plasma-llms`: `minor` (use `changesets-author`)                                          |

Storybook groups patterns by kind, in this order:

| Kind                | `<Group>` in the title | `<group-folder>`        |
| ------------------- | ---------------------- | ----------------------- |
| Experience          | `Experiences`          | `experiences/`          |
| Page template       | `Page templates`       | `page-templates/`       |
| Interaction pattern | `Interaction patterns` | `interaction-patterns/` |

A group shows in the sidebar once it has a page. The existing `NavigateWithLinks.md` /
`interaction-patterns/NavigateWithLinks.mdx` pair is the reference for structure and tone.

## Rules of the workflow

- **One pattern per PR.** Do not bundle several patterns, or a pattern and unrelated build changes.
- **Only agreed content.** When the source is a design artifact, take only what the team marked as agreed (for
  example a "Milestone 1" view). Do not import evidence, page counts, open questions or "In the product" content,
  and do not mention patterns planned for a later milestone: describe the situation in plain words instead.
- **No app-specific names.** The specs reach agents working in other projects, which don't know the Administration
  Console. Don't name its pages, tools or apps (Raw Data, the Relevance Inspector, the Merchandising Hub) to explain a
  rule: state the rule in plain words. Generic resource types (a source, a query pipeline) are fine as examples.
- **Links only to what exists, or will before this merges.** Link a pattern, page template or experience that is in
  the repo, or in an open PR that merges first (say so in the PR description: "Merge after #…"). Anything else is plain
  text until it lands. Specs link to `{{BASE_URL}}/llms/patterns/<PascalName>.md`; the Storybook page turns these
  links into links to the pattern's page.
- **Stacked PRs.** When the work needs an unmerged setup PR, branch from it and target it as the PR base, so the diff
  shows only this pattern. GitHub retargets the PR to `master` once the base merges and its branch is deleted.
- **Folders.** Storybook pages go in their group's folder. The LLM specs stay flat in `packages/llms/src/patterns/`:
  the llms build reads only that folder's top level, and agents find patterns by name, so no build change is needed.

## The spec (`.md`)

The spec is written for agents and for people: the Storybook page shows every section of it, except the footer. Front
matter has `name` (sentence case, as shown to users) and `description` (one sentence agents use to decide
relevance). Then, in this order, keeping the sections that apply:

1. `# <Name>`, then `## Summary`: one short paragraph.
2. Pattern-specific sections from the source, such as `## The three layers`.
3. `## When to use` and `## When not to use`: bullets; "when not" points to the alternative.
4. `## Rules`: bold lead-ins with plain advice (**Sub-tabs only appear inside a tab.**), using "Always" or "Never"
   for a firm rule. No RFC 2119 keywords (MUST, SHOULD), as in the component guidelines.
5. `## Common anti-patterns`: restate rules as concrete mistakes. Do not add new rules here.
6. `## Examples`: one `tsx` block importing only from `@coveord/plasma-mantine` and `@coveord/plasma-react-icons`. Leave the section out when the code depends on the app, such as its router: an example that differs between apps would mislead agents.
7. `## Related`: components, then other patterns.
8. Footer: `---`, then `[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-<kebab-name>--docs)`. It is for
   agents only, and the Storybook page leaves it out.

Storybook renders the spec as Markdown, so write no em dashes, and keep any tag or JSX inside backticks or a code
block.

## The Storybook page (`.mdx`)

The page holds no guidance of its own: it renders the spec, in two parts around the wireframe. `PatternIntro` shows
`## Summary` and any section before `## When to use`; `PatternGuidelines` shows the rest. To change the text, edit the
spec.

```mdx
import {Meta, Unstyled} from '@storybook/addon-docs/blocks';
import {PatternGuidelines, PatternIntro} from '../../../.storybook/PatternSpec';
import {Wireframe, WireframeCaption} from '../Wireframe';

export const BrowsePageDemo = () => <Wireframe label="…">…</Wireframe>;

<Meta title="Patterns/Page templates/Browse page" id="patterns-browse-page" />

# Browse page

<PatternIntro of="BrowsePage" />

<Unstyled>
    <BrowsePageDemo />
    <WireframeCaption>One sentence on what the drawing shows.</WireframeCaption>
</Unstyled>

<PatternGuidelines of="BrowsePage" />
```

- Add a schematic wireframe when the pattern has a visible shape. Build it from the shared blocks in
  `packages/storybook/src/patterns/Wireframe.tsx` and follow [references/wireframe.md](references/wireframe.md): it
  encodes the agreed look (schematic, small, 4:3, token colors). Only the drawing specific to this pattern lives in the
  page; when a second page needs a block, move it to `Wireframe.tsx` instead of copying it.
- No comments at the top level of the `.mdx` file, between the imports and the exports: a `{/* … */}` comment breaks
  the Storybook indexer ("Could not parse expression with acorn") once oxfmt rewrites it, and a `//` line is read as
  page text and mangles the next export. Put comments inside components.

## Validate before committing

1. `pnpm exec oxfmt <changed files>`, then `pnpm changeset:validate`.
2. `cd packages/llms && pnpm build`: the output lists one more pattern and `dist/llms.txt` contains it.
3. `pnpm turbo run test --filter=@coveord/plasma-llms --filter=@coveord/plasma-mcp-server`.
4. `pnpm lint` (set `OXLINT_TSGOLINT_DANGEROUSLY_SUPPRESS_PROGRAM_DIAGNOSTICS=true` if it reports an invalid tsconfig).
5. Open the page in Storybook (`/iframe.html?viewMode=docs&id=patterns-<kebab-name>--docs`) and click every tab or
   control in the wireframe.
