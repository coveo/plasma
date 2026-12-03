import {Plasmantine} from '@coveord/plasma-mantine/plasmantine';
import {DocsContainer, type DocsContainerProps} from '@storybook/addon-docs/blocks';
import type {PropsWithChildren} from 'react';
import {create} from 'storybook/theming';
import {backgroundOptions} from './backgroundOptions.js';
import {DocsTheme} from './styles/docsTheme.js';

/**
 * Plasma has one colour scheme, so the container no longer tracks a dark/light choice: it used to
 * read the global the background toolbar set, falling back to the OS preference and to the value
 * Mantine persists, and a reader who had ever landed on dark stayed there.
 */
const docsTheme = create({base: 'light', appContentBg: backgroundOptions.light.value});

export const ThemedDocsContainer = ({children, context, ...props}: PropsWithChildren<DocsContainerProps>) => (
    <DocsContainer {...props} context={context} theme={docsTheme}>
        <Plasmantine forceColorScheme="light" theme={DocsTheme}>
            <div className="sb-unstyled">{children}</div>
        </Plasmantine>
    </DocsContainer>
);
