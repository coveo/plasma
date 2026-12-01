import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import type {DocEntry} from './build.ts';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const template = fs.readFileSync(path.resolve(currentDir, '../src/llms-full-txt.md'), 'utf-8');

const BOUNDARY = `\n\n${'─'.repeat(80)}\n\n`;

/** Moves every Markdown heading down `levels` levels, leaving `#` lines inside code fences alone. */
const shiftHeadings = (markdown: string, levels: number): string => {
    let inFence = false;
    return markdown
        .split('\n')
        .map((line) => {
            if (line.trimStart().startsWith('```')) {
                inFence = !inFence;
            }
            return !inFence && /^#{1,6} /.test(line) ? `${'#'.repeat(levels)}${line}` : line;
        })
        .join('\n');
};

/**
 * Component specs split their content into `# Guidelines` and `# API reference` sections, so their H1s
 * are part of the content. Other docs (the components overview, patterns, content guidelines and
 * foundations) open with a title H1 that the entry header replaces.
 */
const hasTopLevelSections = (content: string): boolean => /^# Guidelines$/m.test(content);

/** Formats a single doc entry for inline inclusion in llms-full.txt, nested under a `###` entry header. */
export const formatEntry = (entry: DocEntry): string => {
    const header = `### ${entry.name}\n\n${entry.description}`;
    const sectioned = hasTopLevelSections(entry.content);
    const content = sectioned
        ? entry.content
        : // Remove the title heading (replaced by the ### header above)
          entry.content.replace(/^# .+\n/m, '');
    const body = shiftHeadings(
        content
            // Strip the trailing "Full Plasma documentation" link found in component docs
            .replace(/\n---\n\n\[Full Plasma documentation\]\([^)]+\)\s*$/m, '')
            // Collapse excessive blank lines into a single blank line
            .replace(/\n{3,}/g, '\n\n'),
        // `# Guidelines` becomes `#### Guidelines`; a title-less `## Section` becomes `#### Section`
        sectioned ? 3 : 2,
    ).trim();
    return `${header}\n\n${body}`;
};

/** Generates llms-full.txt — a single file concatenating all component, pattern, content guideline, and foundation documentation. */
export const generateLlmsFullTxt = (
    components: DocEntry[],
    patterns: DocEntry[],
    contentGuidelines: DocEntry[],
    foundations: DocEntry[],
): string =>
    template
        .replace('{{COMPONENT_DOCS}}', components.map(formatEntry).join(BOUNDARY))
        .replace('{{PATTERN_DOCS}}', patterns.map(formatEntry).join(BOUNDARY))
        .replace('{{CONTENT_DOCS}}', contentGuidelines.map(formatEntry).join(BOUNDARY))
        .replace('{{FOUNDATION_DOCS}}', foundations.map(formatEntry).join(BOUNDARY));
