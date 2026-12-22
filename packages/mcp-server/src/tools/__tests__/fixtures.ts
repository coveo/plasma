import type {DocData, LlmsData, PatternKindData} from '../types.js';

export const BUTTON: DocData = {
    name: 'Button',
    description: 'A clickable button component',
    content: `# Button\n\nUse the Button to trigger actions.\n\n## Props\n\n| Prop | Type | Default |\n|------|------|---------|\n| variant | string | 'filled' |\n| disabled | boolean | false |\n\n## Usage\n\nImport from \`@coveord/plasma-mantine\`.`,
};

export const MODAL: DocData = {
    name: 'Modal',
    description: 'A dialog overlay component',
    content: `# Modal\n\nUse the Modal to display overlay dialogs.\n\n## Usage\n\nImport from \`@coveord/plasma-mantine\`.`,
};

export const ALERT: DocData = {
    name: 'Alert',
    description: 'An alert notification component',
    content: `# Alert\n\nUse the Alert to display feedback messages.\n\n## Props\n\n| Prop | Type |\n|------|------|\n| color | string |\n\n## Usage\n\nImport from \`@coveord/plasma-mantine\`.`,
};

export const VOICE_GUIDELINE: DocData = {
    name: 'Voice',
    description: "Coveo's required voice qualities (clear, human, helpful) and how to apply tone by context.",
    content: `## Voice of Coveo\n\nVoice is fixed. Every piece of UX copy must be **clear**, **human**, and **helpful**.\n\n### Clear\n\nUse plain words. Be as short as possible.\n\n### Human\n\nSpeak directly to the user.\n\n### Helpful\n\nExplain what the user can do, not what the system did.`,
};

export const WRITING_MECHANICS_GUIDELINE: DocData = {
    name: 'Writing Mechanics',
    description: 'Required rules for grammar, punctuation, capitalization, structure, and length in Coveo UX copy.',
    content: `## Capitalization\n\nUse sentence case for all UI text.\n\n## Punctuation\n\nAdd a period after full sentences. Do not add a period after fragments.`,
};

export const FOUNDATIONS: DocData = {
    name: 'Foundations',
    description: 'Plasma design foundations — color, typography, spacing, radii, shadows, and iconography tokens.',
    content: `# Foundations\n\n## Spacing\n\nSpacing tokens drive margin and padding.\n\n## Radii\n\nBorder-radius tokens drive the radius prop.`,
};

export const NAVIGATE_WITH_LINKS: DocData = {
    name: 'Navigate with links',
    description: 'How to move users to another page, section, or resource with links.',
    content: `# Navigate with links\n\n## Rules\n\n- You MUST NOT use a link for an action.\n- You MUST open external links in a new tab.`,
    kind: 'interaction',
};

export const MANAGE_RESOURCES: DocData = {
    name: 'Manage resources',
    description: 'Experience pattern for a feature about a resource.',
    content: `# Manage resources\n\n## How it unfolds\n\nBrowse, create, manage.`,
    kind: 'experience',
};

export const FORM_PAGE: DocData = {
    name: 'Form page',
    description: 'Page template for creating an item.',
    content: `# Form page\n\n## Layout\n\nOne column of fields.`,
    kind: 'page-template',
};

export const PATTERN_KINDS: PatternKindData[] = [
    {kind: 'experience', title: 'Experience patterns', intro: 'A whole feature or flow.'},
    {kind: 'page-template', title: 'Page templates', intro: 'One page.'},
    {kind: 'interaction', title: 'Interaction patterns', intro: 'One recurring interaction inside a page.'},
];

export const makeData = (
    components: DocData[] = [BUTTON, MODAL, ALERT],
    contentGuidelines: DocData[] = [VOICE_GUIDELINE, WRITING_MECHANICS_GUIDELINE],
    foundations: DocData[] = [FOUNDATIONS],
    patterns: DocData[] = [NAVIGATE_WITH_LINKS],
): LlmsData => ({
    index: 'index content',
    full: 'full content',
    skill: 'skill content',
    components,
    contentGuidelines,
    foundations,
    patterns,
    patternKinds: PATTERN_KINDS,
});
