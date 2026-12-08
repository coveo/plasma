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

    it('groups patterns by kind, from the widest to the narrowest', () => {
        expect(
            listPatterns(makeData(undefined, undefined, undefined, [NAVIGATE_WITH_LINKS, FORM_PAGE, MANAGE_RESOURCES])),
        ).toMatchInlineSnapshot(`
              "# Plasma Patterns

              Patterns combine components to solve a recurring user need. Read them from the widest to the narrowest: the experience pattern a feature belongs to, the page template of each page, then the interaction patterns inside it.

              ## Experience patterns

              A whole feature or flow: its phases, and the page template each phase uses. Start here when building a feature or a new page.

              - **Manage resources**: Experience pattern for a feature about a resource.

              ## Page templates

              One page: its layout and the components in it.

              - **Form page**: Page template for creating an item.

              ## Interaction patterns

              One recurring interaction inside a page.

              - **Navigate with links**: How to move users to another page, section, or resource with links."
            `);
    });

    it('lists a pattern without a kind under Other patterns', () => {
        const {kind: _kind, ...withoutKind} = FORM_PAGE;
        expect(listPatterns(makeData(undefined, undefined, undefined, [withoutKind]))).toMatchInlineSnapshot(`
          "# Plasma Patterns

          Patterns combine components to solve a recurring user need. Read them from the widest to the narrowest: the experience pattern a feature belongs to, the page template of each page, then the interaction patterns inside it.

          ## Other patterns

          Patterns whose kind is not set.

          - **Form page**: Page template for creating an item."
        `);
    });

    it('handles empty patterns', () => {
        expect(listPatterns(makeData(undefined, undefined, undefined, []))).toMatchInlineSnapshot(`
          "# Plasma Patterns

          Patterns combine components to solve a recurring user need. Read them from the widest to the narrowest: the experience pattern a feature belongs to, the page template of each page, then the interaction patterns inside it."
        `);
    });
});
