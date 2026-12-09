import {describe, expect, it} from 'vitest';
import type {DocEntry} from './build.ts';
import {assertPatternKinds, groupPatternsByKind} from './pattern-kinds.ts';

const pattern = (slug: string, kind?: string): DocEntry => ({
    slug,
    name: slug,
    description: `${slug} pattern.`,
    content: `# ${slug}`,
    ...(kind === undefined ? {} : {kind}),
});

const summary = (patterns: DocEntry[]) =>
    groupPatternsByKind(patterns).map(({title, entries}) => [title, entries.map(({slug}) => slug)]);

describe('groupPatternsByKind', () => {
    it('orders the groups from the widest to the narrowest, whatever the order of the specs', () => {
        expect(
            summary([
                pattern('NavigateWithLinks', 'interaction'),
                pattern('FormPage', 'page-template'),
                pattern('ManageResources', 'experience'),
                pattern('ListPage', 'page-template'),
            ]),
        ).toEqual([
            ['Experience patterns', ['ManageResources']],
            ['Page templates', ['FormPage', 'ListPage']],
            ['Interaction patterns', ['NavigateWithLinks']],
        ]);
    });

    it('leaves out the groups that have no pattern', () => {
        expect(summary([pattern('NavigateWithLinks', 'interaction')])).toEqual([
            ['Interaction patterns', ['NavigateWithLinks']],
        ]);
        expect(summary([])).toEqual([]);
    });
});

describe('assertPatternKinds', () => {
    it('accepts specs that all have a known kind', () => {
        expect(() =>
            assertPatternKinds([pattern('ManageResources', 'experience'), pattern('FormPage', 'page-template')]),
        ).not.toThrow();
    });

    it('names every spec with a missing or mistyped kind', () => {
        expect(() =>
            assertPatternKinds([
                pattern('ManageResources', 'Experience'),
                pattern('FormPage', 'page-template'),
                pattern('RoutedModal'),
            ]),
        ).toThrowErrorMatchingInlineSnapshot(`
          [Error: Every pattern spec needs a \`kind:\` frontmatter field, one of: experience, page-template, interaction.
            ManageResources.md: "Experience"
            RoutedModal.md: no kind]
        `);
    });
});
