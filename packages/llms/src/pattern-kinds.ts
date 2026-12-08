import type {DocEntry} from './build.ts';

/**
 * The kinds of pattern, from the widest to the narrowest, as set by the `kind:` frontmatter field of each pattern spec.
 * Agents read them in this order: the experience a feature belongs to, then the page template of each page, then the
 * interaction patterns inside the page.
 */
export const PATTERN_KINDS = [
    {
        kind: 'experience',
        title: 'Experience patterns',
        intro: 'A whole feature or flow: its phases, and the page template each phase uses. Start here when building a feature or a new page.',
    },
    {
        kind: 'page-template',
        title: 'Page templates',
        intro: 'One page: its layout and the components in it.',
    },
    {
        kind: 'interaction',
        title: 'Interaction patterns',
        intro: 'One recurring interaction inside a page.',
    },
] as const;

export type PatternKind = (typeof PATTERN_KINDS)[number]['kind'];

const KNOWN_KINDS: ReadonlySet<string> = new Set(PATTERN_KINDS.map(({kind}) => kind));

export const isPatternKind = (value: unknown): value is PatternKind =>
    typeof value === 'string' && KNOWN_KINDS.has(value);

/**
 * Groups pattern entries by kind, in the order of `PATTERN_KINDS`. Entries without a known kind go in a last
 * "Other patterns" group, so a spec that misses the field is still listed. Empty groups are left out.
 */
interface PatternGroup {
    title: string;
    intro: string;
    entries: DocEntry[];
}

export const groupPatternsByKind = (patterns: DocEntry[]): PatternGroup[] => {
    const groups: PatternGroup[] = PATTERN_KINDS.map(({kind, title, intro}) => ({
        title,
        intro,
        entries: patterns.filter((p) => p.kind === kind),
    }));
    groups.push({
        title: 'Other patterns',
        intro: 'Patterns whose kind is not set.',
        entries: patterns.filter((p) => !isPatternKind(p.kind)),
    });
    return groups.filter(({entries}) => entries.length > 0);
};
