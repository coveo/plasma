# Component Doc Format

Each file in `packages/llms/src/components/` is the single source of a component's documentation.
It has two top-level sections with different readers:

- `# Guidelines` is for UX designers, developers and agents. Storybook renders it on the component's Docs page through the `ComponentIntro` and `ComponentGuidelines` blocks (`packages/storybook/.storybook/ComponentSpec.tsx`), and agents read it through the MCP server and `plasma.coveo.com/llms`.
- `# API reference` is for agents only. Storybook shows the API through its demos and controls instead.

Never write guidance in a Storybook MDX page. Edit the spec, and the page follows.

## File structure

```markdown
---
name: ComponentName                ← REQUIRED
description: One-sentence description used in llms.txt and under the Storybook page title.  ← REQUIRED
---

# Guidelines

## Deprecation ← only for deprecated components, first

## Overview ← REQUIRED

## When to use ← REQUIRED

## When not to use ← REQUIRED

## Best practices ← REQUIRED

## Content guidelines ← when the component shows user-facing copy

## <Component-specific section> ← rare, see below

# API reference

## Variants ← optional

## States ← optional

## Interaction notes ← optional

## Props ← REQUIRED

## Sub-components ← omit if none

## TypeScript namespace aliases ← omit if none

## Usage ← REQUIRED

---

[Full Plasma documentation]({{BASE_URL}})
```

Keep the section names exactly as written. Storybook finds `# Guidelines` and `## Overview` by name, and the MCP server's `get_component_props` tool finds `## Props` by name.

---

## Guidelines section

### Sections

- **Overview**: what the component does, the problem it solves and its role in an interface, in one to three short paragraphs. Don't repeat the frontmatter `description` word for word; Storybook shows both.
- **When to use**: the contexts and selection criteria, as a bullet list.
- **When not to use**: likely misuses, each with the better alternative (`use a link`, `use an ActionIcon`).
- **Best practices**: the consequential decisions about hierarchy, layout, behavior, and accessibility that a demo can't show. Merge decision guidance and anti-patterns here: write one direct recommendation instead of a rule plus an anti-pattern that says the same thing.
- **Content guidelines**: how to write the labels, titles, messages, or other copy the component displays. Omit it when the component shows no meaningful copy. Apply `packages/llms/src/content/WritingMechanics.md` to copy examples.
- **Component-specific section**: only when critical guidance doesn't fit the sections above, for example `## Accessibility` for a component whose main purpose is assistive, or `## Selection behavior`. Variants, states and prop-by-prop details belong in `# API reference`.

### Writing style

Guidelines are read by people first, so write them for UX designers and developers:

- Active voice, plain language, sentence case, American English. Address the reader as "you" when direct instruction helps.
- Write each bullet as a complete sentence ending with a period.
- Use **Always** and **Never** for hard rules (`Always use Button.Tertiary for Cancel`). Don't use RFC 2119 keywords (`MUST`, `SHOULD`, `MAY`) here; agents follow plain rules just as well.
- No em dashes.
- Don't invent behavior or rules. Check the implementation, stories and tests when unsure.

### Markdown constraints

Storybook renders this section with `markdown-to-jsx`, not MDX:

- Put every component name, prop, and code fragment in backticks. A bare `<Tag>` in prose is parsed as HTML and breaks the page.
- No `{{BASE_URL}}` links inside `# Guidelines`; Storybook doesn't substitute them.
- Headings inside a section start at `###`; Storybook moves every guideline heading down one level.
- Bold UI strings in examples, such as **Save changes**.

---

## API reference section

### RFC 2119 keywords

Requirements in `# API reference` MUST use RFC 2119 keywords (always uppercased):

| Keyword                      | Use when                                        |
| ---------------------------- | ----------------------------------------------- |
| **MUST** / **REQUIRED**      | No alternative is acceptable                    |
| **MUST NOT**                 | Absolutely forbidden                            |
| **SHOULD** / **RECOMMENDED** | Strongly preferred; deviation requires a reason |
| **SHOULD NOT**               | Strongly discouraged; valid reasons may exist   |
| **MAY** / **OPTIONAL**       | Genuinely discretionary                         |

**Critical rule:** only use these keywords when the subject is **the developer using the component**. Never use them to describe what the component or library does internally.

- ✓ "MAY be provided to explain why the item is disabled." (user's choice)
- ✓ "Async handlers MAY be provided; the button shows a loading state while the promise resolves." (user's choice + plain fact)
- ✗ "The button MUST show a loading state…" → write: "shows a loading state…"
- ✗ "The card MUST render this content as its label." → write: "Rendered as the primary label."

### Variants, States, Interaction notes

Optional. Use them for behavior details that help an agent pick the right sub-component or prop: which variant fits which emphasis, which states exist, keyboard or focus behavior. Don't repeat a rule that `# Guidelines` already states.

---

## TypeScript namespace aliases

When a component exposes generated Mantine-style type aliases, document them in this optional section after `Props` and `Sub-components`, and before `Usage`. State that aliases are type-only and list only aliases that the component actually exposes. List a resolvable compound child's aliases only through its qualifying parent namespace (for example, `Modal.Footer.Props`), never as standalone child aliases.

```markdown
## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Component.Props`
- `Component.StylesNames`
- `Component.Factory`
```

---

## Usage section

MUST appear after all other sections (Props, Sub-components) and before the footer link. MUST show the most common real-world usage as a self-contained `tsx` snippet. SHOULD use Plasma sub-components where they exist. MAY include 2–3 examples for components with multiple important patterns (e.g. async click, disabled state). MUST NOT be exhaustive — the Props table covers the full API.

````markdown
## Usage

​```tsx
import {Button} from '@coveord/plasma-mantine';

<Button.Primary onClick={() => console.log('saved')}>Save</Button.Primary>

// Async click — button shows a loading spinner automatically
<Button.Primary onClick={async () => { await save(); }}>Save</Button.Primary>

// Disabled with explanation
<Button.Primary disabled disabledTooltip="Complete the form first">Submit</Button.Primary>
​```
````

---

## Props section — two forms

**Form A — No Plasma-specific props:**

```markdown
## Props

_No additional props beyond the Mantine base component._
```

**Form B — With Plasma-specific props:**

```markdown
## Props

> Extends: `MantineBaseProps`, `OtherInterface`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`propName`** `string` · required · default: `undefined` — What it does.
**`optionalProp`** `boolean` · optional · default: `false` — What it does.
```

Rules:

- Use `·` (U+00B7) as separator between metadata fields.
- Use `—` (em dash with spaces) to separate metadata from the description.
- Use `required` or `optional` explicitly for every prop.
- `default:` is always shown; use `undefined` when there is no default (required props always get `undefined`).
- Only list props defined in the Plasma wrapper; inherited Mantine props go in the `> Extends:` note.
- Copy JSDoc from the TypeScript source verbatim when available.

---

## Sub-components section

```markdown
## Sub-components

Plasma provides pre-configured sub-components as convenience wrappers. You SHOULD use these over setting props manually.

- `ComponentName.Variant`
- `ComponentName.OtherVariant`
```

List every static property assigned to the component export.

---

## Annotated example

`packages/llms/src/components/Button.md` is the canonical example. A minimal spec looks like this:

````markdown
---
name: Alert
description: Informational callout for contextual messages, warnings, errors, or success states.
---

# Guidelines

## Overview

The `Alert` draws attention to a message about the current page or task without interrupting the user.

## When to use

- A message applies to the whole page or a section of it.

## When not to use

- For feedback about an action that just happened, use a notification.

## Best practices

- Pick the sub-component that matches the message's severity.

## Content guidelines

- Say what happened and what the user can do next.

# API reference

## Props

_No additional props beyond the Mantine base component._

## Sub-components

Plasma provides pre-configured sub-components as convenience wrappers. You SHOULD use these over setting props manually.

- `Alert.Information`
- `Alert.Advice`
- `Alert.Warning`
- `Alert.Critical`
- `Alert.Success`

## Usage

​```tsx
import {Alert} from '@coveord/plasma-mantine';

<Alert.Warning title="Quota almost reached">You have used 90% of your monthly queries.</Alert.Warning>
​```

---

[Full Plasma documentation]({{BASE_URL}})
````
