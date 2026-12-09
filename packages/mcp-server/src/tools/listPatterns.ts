import type {DocData, LlmsData} from './types.js';

const formatList = (patterns: DocData[]): string =>
    patterns.map((p) => `- **${p.name}**: ${p.description || 'Plasma pattern'}`).join('\n');

/**
 * Lists the patterns in the groups and order of `patternKinds`, which the llms build writes from its own kind list,
 * so `list_patterns` and `llms.txt` always show the same groups. Empty groups are left out.
 */
export const listPatterns = (data: LlmsData): string => {
    const patterns = data.patterns ?? [];
    const sections = (data.patternKinds ?? [])
        .map(({kind, title, intro}) => ({title, intro, entries: patterns.filter((p) => p.kind === kind)}))
        .filter(({entries}) => entries.length > 0)
        .map(({title, intro, entries}) => `## ${title}\n\n${intro}\n\n${formatList(entries)}`);
    return [
        '# Plasma Patterns',
        'Patterns combine components to solve a recurring user need. Read them from the widest to the narrowest: the experience pattern a feature belongs to, the page template of each page, then the interaction patterns inside it.',
        ...sections,
    ].join('\n\n');
};
