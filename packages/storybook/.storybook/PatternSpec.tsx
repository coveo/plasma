/// <reference types="vite/client" />
import {Anchor} from '@coveord/plasma-mantine';
import {Markdown} from '@storybook/addon-docs/blocks';
import type {ReactNode} from 'react';
import {plasmaMarkdownOverrides} from './plasmaMarkdownOverrides.js';

/**
 * Renders a pattern spec from `packages/llms/src/patterns/<Name>.md`, so Storybook and the LLM docs share one source.
 *
 * A pattern spec is one `# Title` followed by `## ` sections, and ends with a "Full Plasma documentation" link for agents,
 * which the page leaves out.
 * The page shows every section, in two parts placed around its wireframe:
 * - `PatternIntro`: the `## Summary`, as the lead of the page, and any section before `## When to use`.
 * - `PatternGuidelines`: `## When to use` and every section after it.
 */

const specs = import.meta.glob<string>('../../llms/src/patterns/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
});

const FRONTMATTER = /^﻿?---\n([\s\S]*?)\n---\n/;
// Links between specs point to their Markdown files for agents: `{{BASE_URL}}/llms/patterns/<Name>.md`.
const SPEC_LINK = /\{\{BASE_URL\}\}\/llms\/patterns\/(\w+)\.md/g;
const SUMMARY = 'Summary';
const FIRST_GUIDELINE = 'When to use';

const specName = (file: string): string => file.replace(/^.*\/(\w+)\.md$/, '$1');

/** The Storybook page id of each spec, from its `name`: `Routed modal` → `patterns-routed-modal`. */
const pageIds = new Map(
    Object.entries(specs).map(([file, raw]) => {
        const name =
            raw
                .match(FRONTMATTER)?.[1]
                .match(/^name:\s*(.*)$/m)?.[1]
                .trim() ?? specName(file);
        return [specName(file), `patterns-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`];
    }),
);

/** Splits the spec body into its `## ` sections, ignoring code fences. Drops the title and the footer for agents. */
const parseSpec = (name: string): Array<[string, string]> => {
    const raw = specs[`../../llms/src/patterns/${name}.md`];
    if (raw === undefined) {
        throw new Error(`No pattern spec found at packages/llms/src/patterns/${name}.md`);
    }
    const body = raw.replace(FRONTMATTER, '').replace(/\n---\n\s*\[Full Plasma documentation\][^\n]*\s*$/, '\n');
    const sections: Array<[string, string]> = [];
    let inFence = false;
    for (const line of body.split('\n')) {
        if (line.trimStart().startsWith('```')) {
            inFence = !inFence;
        }
        if (!inFence && line.startsWith('## ')) {
            sections.push([line.slice(3).trim(), '']);
        } else if (sections.length > 0) {
            sections[sections.length - 1][1] += `${line}\n`;
        }
    }
    return sections;
};

const toMarkdown = (sections: Array<[string, string]>): string =>
    sections
        .map(([title, content]) => `## ${title}\n\n${content.trim()}`)
        .join('\n\n')
        .replace(SPEC_LINK, (link, name: string) =>
            pageIds.has(name) ? `./?path=/docs/${pageIds.get(name)}--docs` : link,
        );

/** Opens links to other Storybook pages in the whole Storybook window, not in the docs frame. */
const SpecAnchor = ({href, children}: {href?: string; children?: ReactNode}) => (
    <Anchor href={href} target={href?.startsWith('./?path=') ? '_top' : undefined}>
        {children}
    </Anchor>
);

const SpecMarkdown = ({children}: {children: string}) => (
    <Markdown options={{overrides: {...plasmaMarkdownOverrides, a: SpecAnchor}}}>{children}</Markdown>
);

const firstGuideline = (sections: Array<[string, string]>): number => {
    const index = sections.findIndex(([title]) => title === FIRST_GUIDELINE);
    return index === -1 ? sections.length : index;
};

/** The summary as the lead of the page, and any other section before `## When to use`, shown above the wireframe. */
export const PatternIntro = ({of}: {of: string}) => {
    const sections = parseSpec(of);
    const intro = sections.slice(0, firstGuideline(sections));
    const summary = intro.find(([title]) => title === SUMMARY)?.[1].trim();
    const others = intro.filter(([title]) => title !== SUMMARY);
    return (
        <>
            {summary && (
                <div className="docs-lead">
                    <SpecMarkdown>{summary}</SpecMarkdown>
                </div>
            )}
            {others.length > 0 && <SpecMarkdown>{toMarkdown(others)}</SpecMarkdown>}
        </>
    );
};

/** `## When to use` and every section after it, shown below the wireframe. */
export const PatternGuidelines = ({of}: {of: string}) => {
    const sections = parseSpec(of);
    return <SpecMarkdown>{toMarkdown(sections.slice(firstGuideline(sections)))}</SpecMarkdown>;
};
