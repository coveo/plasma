import type {DocEntry} from './build.ts';

/**
 * The kinds of pattern, from the widest to the narrowest, as set by the `kind:` frontmatter field of each pattern spec.
 * Agents read them in this order: the experience a feature belongs to, then the page template of each page, then the
 * interaction patterns inside the page.
 *
 * The build writes this list to `llms/patterns/kinds.json`, so other packages (the MCP server) render the same groups.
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
 * Throws when a pattern spec has no `kind:` or one that isn't in `PATTERN_KINDS`, naming every such spec, so a
 * missing or mistyped kind fails the build instead of leaving the pattern out of its group.
 */
export const assertPatternKinds = (patterns: DocEntry[]): void => {
    const invalid = patterns.filter((p) => !isPatternKind(p.kind));
    if (invalid.length > 0) {
        const expected = PATTERN_KINDS.map(({kind}) => kind).join(', ');
        const list = invalid
            .map((p) => `  ${p.slug}.md: ${p.kind === undefined ? 'no kind' : `"${p.kind}"`}`)
            .join('\n');
        throw new Error(`Every pattern spec needs a \`kind:\` frontmatter field, one of: ${expected}.\n${list}`);
    }
};

interface PatternGroup {
    title: string;
    intro: string;
    entries: DocEntry[];
}

/**
 * Groups pattern entries by kind, in the order of `PATTERN_KINDS`, and leaves out empty groups.
 * Run `assertPatternKinds` first: an entry without a known kind is in no group.
 */
export const groupPatternsByKind = (patterns: DocEntry[]): PatternGroup[] =>
    PATTERN_KINDS.map(({kind, title, intro}) => ({
        title,
        intro,
        entries: patterns.filter((p) => p.kind === kind),
    })).filter(({entries}) => entries.length > 0);
