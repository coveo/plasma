import './styles/reset.css';

import '@mantine/core/styles.layer.css';
import '@mantine/carousel/styles.layer.css';
import '@mantine/dates/styles.layer.css';
import '@mantine/notifications/styles.layer.css';

import './styles/headings.css';
import './styles/typography.css';
import './styles/docsPage.css';
import './styles/controls.css';

import type {Preview} from '@storybook/react-vite';
import {backgroundOptions, getPreferredColorScheme} from './backgroundOptions.js';
import {useColorScheme} from './decorators/useColorScheme.js';
import {themes, withTheme} from './decorators/withTheme.js';
import {ThemedDocsContainer} from './ThemedDocsContainer.js';
import {plasmaDocsComponents} from './plasmaMarkdownOverrides.js';

const preview: Preview = {
    globalTypes: {
        primaryColor: {
            description: "Primary color applied to Mantine's theme",
            toolbar: {
                title: 'Primary Color',
                icon: 'paintbrush',
                items: themes,
                dynamicTitle: true,
            },
        },
    },
    initialGlobals: {
        primaryColor: 'teal',
        backgrounds: {value: getPreferredColorScheme()},
    },
    parameters: {
        backgrounds: {
            options: backgroundOptions,
            // Lighter than Storybook's 0.5, so the grid stays behind the component.
            grid: {opacity: 0.15},
        },
        docs: {
            codePanel: true,
            container: ThemedDocsContainer,
            toc: {
                headingSelector: 'h2',
                title: 'On this page',
            },
            components: plasmaDocsComponents,
        },
        controls: {
            // The panel of the canvas shows what each control is, like the table of the docs pages.
            expanded: true,
            disableSaveFromUI: true,
        },
    },
    decorators: [useColorScheme, withTheme],
};

export default preview;
