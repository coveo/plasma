import {describe, expect, it} from 'vitest';
import {listPatterns} from '../listPatterns.js';
import {FORM_PAGE, MANAGE_RESOURCES, makeData, NAVIGATE_WITH_LINKS} from './fixtures.js';

describe('listPatterns', () => {
    it('returns a formatted markdown list', () => {
        expect(listPatterns(makeData())).toMatchInlineSnapshot(`
          "# Plasma Patterns

          Patterns combine components to solve a recurring user need. Read them from the widest to the narrowest: the experience pattern a feature belongs to, the page template of each page, then the interaction patterns inside it.

          ## Interaction patterns

          One recurring interaction inside a page.

          - **Navigate with links**: How to move users to another page, section, or resource with links."
        `);
    });

    it('groups patterns in the order of patternKinds, from the widest to the narrowest', () => {
        expect(
            listPatterns(makeData(undefined, undefined, undefined, [NAVIGATE_WITH_LINKS, FORM_PAGE, MANAGE_RESOURCES])),
        ).toMatchInlineSnapshot(`
              "# Plasma Patterns

              Patterns combine components to solve a recurring user need. Read them from the widest to the narrowest: the experience pattern a feature belongs to, the page template of each page, then the interaction patterns inside it.

              ## Experience patterns

              A whole feature or flow.

              - **Manage resources**: Experience pattern for a feature about a resource.

              ## Page templates

              One page.

              - **Form page**: Page template for creating an item.

              ## Interaction patterns

              One recurring interaction inside a page.

              - **Navigate with links**: How to move users to another page, section, or resource with links."
            `);
    });

    it('takes the group titles, intros and order from patternKinds', () => {
        const data = {
            ...makeData(undefined, undefined, undefined, [FORM_PAGE, MANAGE_RESOURCES]),
            patternKinds: [
                {kind: 'page-template', title: 'Pages first', intro: 'Reordered.'},
                {kind: 'experience', title: 'Experiences second', intro: 'Reordered.'},
            ],
        };
        expect(listPatterns(data)).toMatchInlineSnapshot(`
          "# Plasma Patterns

          Patterns combine components to solve a recurring user need. Read them from the widest to the narrowest: the experience pattern a feature belongs to, the page template of each page, then the interaction patterns inside it.

          ## Pages first

          Reordered.

          - **Form page**: Page template for creating an item.

          ## Experiences second

          Reordered.

          - **Manage resources**: Experience pattern for a feature about a resource."
        `);
    });

    it('handles empty patterns', () => {
        expect(listPatterns(makeData(undefined, undefined, undefined, []))).toMatchInlineSnapshot(`
          "# Plasma Patterns

          Patterns combine components to solve a recurring user need. Read them from the widest to the narrowest: the experience pattern a feature belongs to, the page template of each page, then the interaction patterns inside it."
        `);
    });
});
