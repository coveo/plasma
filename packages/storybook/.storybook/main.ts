import type {StorybookConfig} from '@storybook/react-vite';
import {readFileSync} from 'node:fs';
import {dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const getAbsolutePath = (value: string): any => dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));

const config: StorybookConfig = {
    stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
    framework: {
        name: getAbsolutePath('@storybook/react-vite'),
        options: {},
    },
    addons: [getAbsolutePath('@storybook/addon-docs')],
    features: {
        interactions: false,
        actions: false,
        sidebarOnboardingChecklist: false,
    },
    staticDirs: ['../public'],
    // The sidebar and the panel can't import a stylesheet, so it goes in their page, after `manager-head.html`.
    managerHead: (head = '') =>
        `${head}\n<style>${readFileSync(new URL('./styles/controls.css', import.meta.url), 'utf8')}</style>`,
    storySorts: [
        {
            // Sections and groups are ordered explicitly; everything else (the
            // components inside each group) falls back to alphabetical.
            method: 'alphabetical',
            order: [
                'Get started',
                ['Getting Started', 'Using LLMs'],
                'Foundations',
                ['Colors', 'Typography', 'Spacings', 'Radii', 'Shadows', 'Iconography', 'Variables'],
                'Components',
                [
                    // Overview is the section index, so it stays on top. The groups
                    // below it are alphabetical, as are the components inside them.
                    'Overview',
                    'Buttons',
                    'Combobox',
                    'Data display',
                    'Feedback',
                    'Inputs',
                    'Layout',
                    'Navigation',
                    'Overlays',
                ],
                'Patterns',
                [
                    'Overview',
                    // Same order as the pattern artifact: experiences use page templates, which use interaction
                    // patterns. A group shows up once it has a page.
                    'Experiences',
                    ['Manage resources', 'Manage end-user interfaces', 'Troubleshooting'],
                    'Page templates',
                    [
                        'List page',
                        'Detail page',
                        'Edit page',
                        'Form page',
                        'Boundaries page',
                        'Live editor page',
                        'Browse page',
                        'Lookup page',
                    ],
                    'Interaction patterns',
                    [
                        'Navigate with links',
                        'Hide or disable an action',
                        'Tabs and sub-tabs',
                        'Routed modal',
                        'Leave with unsaved changes',
                    ],
                ],
                'Content',
                ['About Content', 'Audience', 'Voice', 'Writing mechanics', 'Product vocabulary', 'Glossary'],
                '*',
                'changelogs',
            ],
        },
    ],
};

export default config;
