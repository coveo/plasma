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
| Storybook sidebar order       | `packages/storybook/.storybook/preview.tsx`                       | Add the page's title to its group's list under `'Patterns'` (see below)                            |
| Release notes                 | `.changeset/*.md`                                                 | `@coveord/plasma-llms`: `minor` (use `changesets-author`)                                          |

Storybook groups patterns by kind, in this order:

| Kind                | `<Group>` in the title | `<group-folder>`        |
| ------------------- | ---------------------- | ----------------------- |
| Experience          | `Experiences`          | `experiences/`          |
| Page template       | `Page templates`       | `page-templates/`       |
| Interaction pattern | `Interaction patterns` | `interaction-patterns/` |

A group shows in the sidebar once it has a page. In `preview.tsx`, each group name under `'Patterns'` is followed by
the list of its pages, such as `'Interaction patterns', ['Navigate with links', 'Hide or disable an action']`. Add the
last segment of the page's title (`'Routed modal'`, not `RoutedModal`) to the end of its group's list. If the group
has no list yet, add one right after the group name.

Before writing, read a merged spec of the same kind and match its sections: `HideOrDisableAnAction.md` for an
interaction pattern, `DetailPage.md` for a page template, `ManageResources.md` for an experience. Don't copy
`NavigateWithLinks`: it predates this format (its page holds the guidance and its spec is a stub).

This skill is the only source for the pattern format. Component specs and component Storybook pages have their own
skills, `plasma-component-docs` and `storybook-component-docs`.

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
relevance).

The Storybook page splits the spec on `## When to use`: everything before it renders above the wireframe, and
`## When to use` and everything after it render below. So `## Summary`, `## When to use` and `## When not to use` are
required in every spec. Without `## When to use`, the whole spec renders above the wireframe and nothing below it.

The sections, in order:

| Section                                          | Interaction pattern           | Page template                                             | Experience                                                   |
| ------------------------------------------------ | ----------------------------- | --------------------------------------------------------- | ------------------------------------------------------------ |
| `# <Name>`, then `## Summary`                    | Required                      | Required                                                  | Required                                                     |
| A framing section, such as `## The three states` | Optional, above the wireframe | Never                                                     | Never                                                        |
| `## When to use`, `## When not to use`           | Required                      | Required                                                  | Required                                                     |
| The kind's own sections                          | `## Rules`, required          | Optional, such as `## Interaction patterns` or `## Steps` | Required: `## How it unfolds`, `## Choosing a page template` |
| `## Common anti-patterns`                        | Required                      | Required                                                  | Never                                                        |
| `## Examples`                                    | Optional                      | Optional                                                  | Never                                                        |
| `## Related`                                     | When there are links          | Same                                                      | Same                                                         |
| Footer                                           | Required                      | Required                                                  | Required                                                     |

How to write each one:

- **Summary:** one short paragraph, two or three sentences.
- **When to use / When not to use:** bullets. Each "when not" bullet names what to use instead.
- **Rules:** one bullet per rule. Start with the rule in bold as a short sentence (**Sub-tabs only appear inside a
  tab.**), then explain it in one to three sentences, using "Always" or "Never" for a firm rule. No RFC 2119 keywords
  (MUST, SHOULD), as in the component guidelines. Give one concrete example per rule, using a UI label in bold, such as
  **Rescan** or **Set as default**: a label is fine, an app, page or tool name is not (see "No app-specific names").
  Cover the edge where two rules meet ("A missing privilege wins.").
- **Common anti-patterns:** one bullet per mistake, describing what the user sees, not the rule it breaks ("A disabled
  action with no tooltip and no reason visible nearby."). Don't add new rules here.
- **Examples:** one `tsx` block importing only from `@coveord/plasma-mantine` and `@coveord/plasma-react-icons`. Leave
  the section out when the code depends on the app, such as its router: an example that differs between apps would
  mislead agents.
- **Related:** components, then other patterns.
- **Footer:** `---`, then `[Full Plasma documentation]({{BASE_URL}}/?path=/docs/<page-id>--docs)`. It is for agents
  only, and the Storybook page leaves it out.

The page id is `patterns-` followed by the front matter `name` in kebab case: `Routed modal` gives
`patterns-routed-modal`. Use it in the footer and in the page's `<Meta id>`. `PatternSpec.tsx` builds the same id from
`name` to turn links between specs into links between pages, so the three must match.

Storybook renders the spec as Markdown, so write no em dashes, and keep any tag or JSX inside backticks or a code
block.

### Cross-reference the components

A pattern often changes how a component is used. In the same PR, add a one-line pointer in the `## Best practices` of
each affected component spec, such as in `Modal.md`: "When the user closes a modal with unsaved changes, follow the
Leave with unsaved changes pattern." Search the component specs for examples the pattern now contradicts, and fix them
too.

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

1. `pnpm exec oxfmt <changed files>`, then `pnpm changeset:validate`. A pattern change is a release of
   `@coveord/plasma-llms`, so it always needs a changeset.
2. `pnpm turbo run build --filter=@coveord/plasma-mcp-server`: it rebuilds `llms/dist` and the copy of the specs the
   MCP server serves. `dist/llms.txt` lists the pattern. (`pnpm component-docs:check` doesn't check patterns.)
3. `pnpm turbo run test --filter=@coveord/plasma-llms --filter=@coveord/plasma-mcp-server`.
4. `pnpm lint` (set `OXLINT_TSGOLINT_DANGEROUSLY_SUPPRESS_PROGRAM_DIAGNOSTICS=true` if it reports an invalid tsconfig).
5. `cd packages/storybook && pnpm build`: it catches a missing import in the `.mdx`, which lint and tsc don't.
6. Open the page in Storybook (`/iframe.html?viewMode=docs&id=patterns-<kebab-name>--docs`) and click every tab or
   control in the wireframe.
