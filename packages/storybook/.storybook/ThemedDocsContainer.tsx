import {useMantineColorScheme} from '@coveord/plasma-mantine/core';
import {Plasmantine} from '@coveord/plasma-mantine/plasmantine';
import {DocsContainer, type DocsContainerProps} from '@storybook/addon-docs/blocks';
import {type PropsWithChildren, useEffect, useLayoutEffect, useMemo, useState} from 'react';
import {GLOBALS_UPDATED} from 'storybook/internal/core-events';
import {getPreferredColorScheme} from './backgroundOptions.js';
import {DocsPrimaryColorContext} from './DocsPrimaryColor.js';
import {getGlobalFromUrl} from './getGlobalFromUrl.js';
import {applyAccent, type HubColor, toHubColor} from './hubColors.js';
import {PageFeedback} from './PageFeedback.js';
import {getStorybookTheme} from './storybookThemes.js';
import {createDocsTheme} from './styles/docsTheme.js';

/** The toolbar's primary color: the one in the URL when set, else the initial global. */
const getInitialPrimaryColor = (context: DocsContainerProps['context']): HubColor =>
    toHubColor(getGlobalFromUrl('primaryColor') ?? context.projectAnnotations.initialGlobals?.primaryColor);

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
            setPrimaryColor(toHubColor(globals.primaryColor));
        };
        context.channel.on(GLOBALS_UPDATED, onGlobalsUpdated);
        return () => context.channel.off(GLOBALS_UPDATED, onGlobalsUpdated);
    }, [context.channel, setIsDark]);

    const scheme = isDark ? 'dark' : 'light';
    const docsTheme = useMemo(() => createDocsTheme(primaryColor), [primaryColor]);
    useLayoutEffect(() => applyAccent(primaryColor, scheme), [primaryColor, scheme]);

    return (
        <Plasmantine defaultColorScheme={scheme} theme={docsTheme}>
            <SchemeWatcher isDark={isDark} />
            <DocsContainer {...props} context={context} theme={getStorybookTheme(primaryColor, scheme)}>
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
