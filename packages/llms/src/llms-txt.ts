import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import type {DocEntry} from './build.ts';
import {groupPatternsByKind} from './pattern-kinds.ts';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const template = fs.readFileSync(path.resolve(currentDir, '../src/llms-txt.md'), 'utf-8');

/** Generates the llms.txt index file following the llmstxt.org standard. */
export const generateLlmsTxt = (
    components: DocEntry[],
    patterns: DocEntry[],
    contentGuidelines: DocEntry[],
    foundations: DocEntry[],
    baseUrl: string,
): string => {
    const componentList = components
        .map(
            (c) =>
                `- [${c.name}](${baseUrl}/llms/components/${c.slug}.md): ${c.description || `${c.name} component from @coveord/plasma-mantine`}`,
        )
        .join('\n');

    const patternList = groupPatternsByKind(patterns)
        .map(({title, intro, entries}) => {
            const list = entries
                .map((p) => `- [${p.name}](${baseUrl}/llms/patterns/${p.slug}.md): ${p.description || p.name}`)
                .join('\n');
            return `### ${title}\n\n${intro}\n\n${list}`;
        })
        .join('\n\n');

    const contentList = contentGuidelines
        .map((g) => `- [${g.name}](${baseUrl}/llms/content/${g.slug}.md): ${g.description || g.name}`)
        .join('\n');

    const foundationList = foundations
        .map((f) => `- [${f.name}](${baseUrl}/llms/foundations/${f.slug}.md): ${f.description || f.name}`)
        .join('\n');

    return template
        .replace('{{COMPONENT_LIST}}', componentList)
        .replace('{{PATTERN_LIST}}', patternList)
        .replace('{{CONTENT_LIST}}', contentList)
        .replace('{{FOUNDATION_LIST}}', foundationList);
};
