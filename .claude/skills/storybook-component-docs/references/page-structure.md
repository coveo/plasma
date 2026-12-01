# Component page structure

Use this structure for component pages under `packages/storybook/src/components/`.
The Button page at `packages/storybook/src/components/call-to-action/Button.mdx` is the canonical example.

## Canonical template

```mdx
import {Canvas, Controls, Meta} from '@storybook/addon-docs/blocks';
import {ComponentGuidelines, ComponentIntro} from '../../../.storybook/ComponentSpec';
import * as ComponentStories from './ComponentName.stories';

<Meta of={ComponentStories} tags={['!dev']} />

# ComponentName

<ComponentIntro of="ComponentName" />

## Usage

<Canvas of={ComponentStories.Demo} />
<Controls of={ComponentStories.Demo} />

<ComponentGuidelines of="ComponentName" />
```

Replace `ComponentStories.Demo` with the best representative exported story.
Omit Controls when the story has no useful controllable arguments.

## What renders where

| Page part                           | Source                                                                         |
| ----------------------------------- | ------------------------------------------------------------------------------ |
| One-sentence description            | Spec frontmatter `description`, through `ComponentIntro`                       |
| `## Overview`                       | Spec `# Guidelines` → `## Overview`, through `ComponentIntro`                  |
| `## Usage` demo and controls        | The MDX page and its story                                                     |
| `## Guidelines` and its subsections | Spec `# Guidelines`, every section but Overview, through `ComponentGuidelines` |
| API reference                       | Not shown. Controls and the code panel cover it                                |

To change any text on the page, edit the spec with the `plasma-component-docs` skill.

## Required elements

- A story namespace import and `<Meta of={...} />`
- An H1 component name
- `<ComponentIntro of="..." />`
- `## Usage` with a representative Canvas
- `<ComponentGuidelines of="..." />`

## Component-specific demo sections

Add a section between Usage and Guidelines only when a second demo shows something essential the main one can't, such as a sub-component with different behavior.
Give it an H2, one or two sentences of context, and its own Canvas. The Anchor page's `## External links` section is the example.

Keep guidance out of these sections. If the demo needs a rule to go with it, put the rule in the spec.
