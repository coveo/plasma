import type {DocData, LlmsData} from './types.js';

/** Pattern kinds from the widest to the narrowest, matching `packages/llms/src/pattern-kinds.ts`. */
const PATTERN_KINDS = [
    {
        kind: 'experience',
        title: 'Experience patterns',
        intro: 'A whole feature or flow: its phases, and the page template each phase uses. Start here when building a feature or a new page.',
    },
    {kind: 'page-template', title: 'Page templates', intro: 'One page: its layout and the components in it.'},
    {kind: 'interaction', title: 'Interaction patterns', intro: 'One recurring interaction inside a page.'},
];

const KNOWN_KINDS = new Set(PATTERN_KINDS.map(({kind}) => kind));

const formatList = (patterns: DocData[]): string =>
    patterns.map((p) => `- **${p.name}**: ${p.description || 'Plasma pattern'}`).join('\n');

export const listPatterns = (data: LlmsData): string => {
    const patterns = data.patterns ?? [];
    const groups = [
        ...PATTERN_KINDS.map(({kind, title, intro}) => ({
            title,
            intro,
            entries: patterns.filter((p) => p.kind === kind),
        })),
        {
            title: 'Other patterns',
            intro: 'Patterns whose kind is not set.',
            entries: patterns.filter((p) => !p.kind || !KNOWN_KINDS.has(p.kind)),
        },
    ].filter(({entries}) => entries.length > 0);

    const sections = groups.map(({title, intro, entries}) => `## ${title}\n\n${intro}\n\n${formatList(entries)}`);
    return [
        '# Plasma Patterns',
        'Patterns combine components to solve a recurring user need. Read them from the widest to the narrowest: the experience pattern a feature belongs to, the page template of each page, then the interaction patterns inside it.',
        ...sections,
    ].join('\n\n');
};
