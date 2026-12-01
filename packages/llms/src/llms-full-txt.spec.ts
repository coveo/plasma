import {describe, expect, it} from 'vitest';
import {formatEntry} from './llms-full-txt.ts';

const headings = (text: string): string[] => text.split('\n').filter((line) => /^#{1,6} /.test(line));

describe('formatEntry', () => {
    it('nests both sections of a component spec under the entry header', () => {
        const text = formatEntry({
            slug: 'Button',
            name: 'Button',
            description: 'Action button.',
            content: [
                '# Guidelines',
                '',
                '## Overview',
                '',
                'Triggers an action.',
                '',
                '# API reference',
                '',
                '## Props',
                '',
                '### Button.Group props',
                '',
                '---',
                '',
                '[Full Plasma documentation](https://plasma.coveo.com)',
                '',
            ].join('\n'),
        });

        expect(headings(text)).toEqual([
            '### Button',
            '#### Guidelines',
            '##### Overview',
            '#### API reference',
            '##### Props',
            '###### Button.Group props',
        ]);
        expect(text).not.toContain('Full Plasma documentation');
    });

    it('replaces the title heading of other docs with the entry header', () => {
        const text = formatEntry({
            slug: 'NavigateWithLinks',
            name: 'Navigate with links',
            description: 'Pattern for links.',
            content: '# Navigate with links\n\n## When to use\n\nText.\n\n### Details\n',
        });

        expect(headings(text)).toEqual(['### Navigate with links', '#### When to use', '##### Details']);
    });

    it('leaves # lines inside code fences alone', () => {
        const text = formatEntry({
            slug: 'Carousel',
            name: 'Carousel',
            description: 'Slides.',
            content: '# Guidelines\n\n## Overview\n\n```bash\n# install the package\npnpm add embla-carousel\n```\n',
        });

        expect(text).toContain('```bash\n# install the package\npnpm add embla-carousel\n```');
    });
});
