import {useMantineColorScheme} from '@coveord/plasma-mantine/core';
import {Plasmantine} from '@coveord/plasma-mantine/plasmantine';
import {DocsContainer, type DocsContainerProps} from '@storybook/addon-docs/blocks';
import {type PropsWithChildren, useEffect, useState} from 'react';
import {GLOBALS_UPDATED} from 'storybook/internal/core-events';
import {getPreferredColorScheme} from './backgroundOptions.js';
import {DocsPrimaryColorContext} from './DocsPrimaryColor.js';
import {PageFeedback} from './PageFeedback.js';
import {storybookThemes} from './storybookThemes.js';
import {DocsTheme} from './styles/docsTheme.js';

/** The value of a toolbar global in the `globals` URL param, such as `primaryColor:blue;backgrounds.value:dark`. */
const getGlobalFromUrl = (name: string): string | undefined =>
    new URLSearchParams(window.location.search)
        .get('globals')
        ?.split(';')
        .map((global) => global.split(':'))
        .find(([key]) => key === name)?.[1];

/** The toolbar's primary color: the one in the URL when set, else the initial global. */
const getInitialPrimaryColor = (context: DocsContainerProps['context']): string => {
    return (
        getGlobalFromUrl('primaryColor') ??
        (context.projectAnnotations.initialGlobals?.primaryColor as string | undefined) ??
        'teal'
    );
};

export const ThemedDocsContainer = ({children, context, ...props}: PropsWithChildren<DocsContainerProps>) => {
    const [isDark, setIsDark] = useState(() => {
        const stories = context.componentStories();

        if (stories.length > 0) {
            return context.getStoryContext(stories[0]).globals?.backgrounds?.value === 'dark';
        }
        // Unattached docs remount on globals change, so they read the choice in the URL, then the last one made
        return (getGlobalFromUrl('backgrounds.value') ?? getPreferredColorScheme()) === 'dark';
    });

    const [primaryColor, setPrimaryColor] = useState(() => getInitialPrimaryColor(context));

    useEffect(() => {
        const onGlobalsUpdated = ({globals}: {globals: Record<string, unknown>}) => {
            const newIsDark = (globals.backgrounds as {value?: string})?.value === 'dark';
            setIsDark(newIsDark);
            setPrimaryColor((globals.primaryColor as string | undefined) ?? 'teal');
        };
        context.channel.on(GLOBALS_UPDATED, onGlobalsUpdated);
        return () => context.channel.off(GLOBALS_UPDATED, onGlobalsUpdated);
    }, [context.channel, setIsDark]);

    return (
        <Plasmantine defaultColorScheme={isDark ? 'dark' : 'light'} theme={DocsTheme}>
            <SchemeWatcher isDark={isDark} />
            <DocsContainer {...props} context={context} theme={isDark ? storybookThemes.dark : storybookThemes.light}>
                <DocsPrimaryColorContext.Provider value={primaryColor}>
                    <div className="sb-unstyled docs-page">{children}</div>
                </DocsPrimaryColorContext.Provider>
            </DocsContainer>
            {/* Outside the container, to take the full width below the page and its "On this page" rail. */}
            <PageFeedback />
        </Plasmantine>
    );
};

const SchemeWatcher = ({isDark}: {isDark: boolean}) => {
    const {setColorScheme} = useMantineColorScheme();
    useEffect(() => {
        setColorScheme(isDark ? 'dark' : 'light');
    }, [isDark]);
    return null;
};
