/// <reference types="vite/client" />
import {Markdown} from '@storybook/addon-docs/blocks';
import {plasmaMarkdownOverrides} from './plasmaMarkdownOverrides.js';

/**
 * Renders the human-facing parts of a component spec from `packages/llms/src/components/<Name>.md`,
 * so Storybook and the LLM docs share one source.
 *
 * A spec has two top-level sections: `# Guidelines` (for designers, developers and agents) and
 * `# API reference` (agents only; Storybook shows the API through its demos and controls).
 * Storybook reads only `# Guidelines`.
 */

const specs = import.meta.glob<string>('../../llms/src/components/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
});

interface ParsedSpec {
    description: string;
    overview: string;
    guidelines: string;
}

const FRONTMATTER = /^﻿?---\n([\s\S]*?)\n---\n/;

/** Splits a Markdown body into its sections at the given heading level, ignoring code fences. */
const splitSections = (markdown: string, level: number): Map<string, string> => {
    const marker = `${'#'.repeat(level)} `;
    const sections = new Map<string, string>();
    let current: string | undefined;
    let inFence = false;
    for (const line of markdown.split('\n')) {
        if (line.trimStart().startsWith('```')) {
            inFence = !inFence;
        }
        if (!inFence && line.startsWith(marker)) {
            current = line.slice(marker.length).trim();
            sections.set(current, '');
        } else if (current !== undefined) {
            sections.set(current, `${sections.get(current)}${line}\n`);
        }
    }
    return sections;
};

/** Moves every heading down one level (`###` becomes `####`), ignoring code fences. */
const demoteHeadings = (markdown: string): string => {
    let inFence = false;
    return markdown
        .split('\n')
        .map((line) => {
            if (line.trimStart().startsWith('```')) {
                inFence = !inFence;
            }
            return !inFence && /^#{1,5} /.test(line) ? `#${line}` : line;
        })
        .join('\n');
};

const parseSpec = (name: string): ParsedSpec => {
    const raw = specs[`../../llms/src/components/${name}.md`];
    if (raw === undefined) {
        throw new Error(`No component spec found at packages/llms/src/components/${name}.md`);
    }
    const frontmatter = raw.match(FRONTMATTER);
    const description = frontmatter?.[1].match(/^description:\s*(.*)$/m)?.[1].trim() ?? '';
    const body = frontmatter ? raw.slice(frontmatter[0].length) : raw;

    const guidelinesSection = splitSections(body, 1).get('Guidelines');
    if (guidelinesSection === undefined) {
        throw new Error(`packages/llms/src/components/${name}.md has no "# Guidelines" section`);
    }
    const subsections = splitSections(guidelinesSection, 2);
    const overview = subsections.get('Overview')?.trim() ?? '';
    subsections.delete('Overview');

    // The page's H1 is the component name and `## Usage` holds the demo, so the spec's
    // `## When to use`, `## Best practices`… sit one level down, under `## Guidelines`.
    const guidelines = [...subsections]
        .map(([title, content]) => `### ${title}\n\n${demoteHeadings(content.trim())}`)
        .join('\n\n');

    return {description, overview, guidelines};
};

const SpecMarkdown = ({children}: {children: string}) => (
    <Markdown options={{overrides: plasmaMarkdownOverrides}}>{children}</Markdown>
);

/** The one-sentence description and `## Overview`, shown above the demo. */
export const ComponentIntro = ({of}: {of: string}) => {
    const {description, overview} = parseSpec(of);
    return (
        <>
            {description && (
                <div className="docs-lead">
                    <p>{description}</p>
                </div>
            )}
            {overview && <SpecMarkdown>{`## Overview\n\n${overview}`}</SpecMarkdown>}
        </>
    );
};

/** `## Guidelines`: when to use, when not to use, best practices and content guidelines. */
export const ComponentGuidelines = ({of}: {of: string}) => {
    const {guidelines} = parseSpec(of);
    return guidelines ? <SpecMarkdown>{`## Guidelines\n\n${guidelines}`}</SpecMarkdown> : null;
};
