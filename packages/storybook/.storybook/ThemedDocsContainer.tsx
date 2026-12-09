import {useMantineColorScheme} from '@coveord/plasma-mantine/core';
import {Plasmantine} from '@coveord/plasma-mantine/plasmantine';
import {DocsContainer, type DocsContainerProps} from '@storybook/addon-docs/blocks';
import {type PropsWithChildren, useEffect, useMemo, useState} from 'react';
import {GLOBALS_UPDATED} from 'storybook/internal/core-events';
import {create} from 'storybook/theming';
import {backgroundOptions, getPreferredColorScheme} from './backgroundOptions.js';
import {DocsPrimaryColorContext} from './DocsPrimaryColor.js';
import {DocsTheme} from './styles/docsTheme.js';

/** The toolbar's primary color: the `globals` URL param when set, else the initial global. */
const getInitialPrimaryColor = (context: DocsContainerProps['context']): string => {
    const fromUrl = new URLSearchParams(window.location.search)
        .get('globals')
        ?.split(';')
        .map((global) => global.split(':'))
        .find(([key]) => key === 'primaryColor')?.[1];
    return fromUrl ?? (context.projectAnnotations.initialGlobals?.primaryColor as string | undefined) ?? 'teal';
};

export const ThemedDocsContainer = ({children, context, ...props}: PropsWithChildren<DocsContainerProps>) => {
    const [isDark, setIsDark] = useState(() => {
        const stories = context.componentStories();

        if (stories.length > 0) {
            return context.getStoryContext(stories[0]).globals?.backgrounds?.value === 'dark';
        }
        // Unattached docs remount on globals change, so an explicit choice must win over the OS preference
        return getPreferredColorScheme() === 'dark';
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

    const docsTheme = useMemo(
        () =>
            create({
                base: isDark ? 'dark' : 'light',
                appContentBg: isDark ? backgroundOptions.dark.value : backgroundOptions.light.value,
            }),
        [isDark],
    );

    return (
        <DocsContainer {...props} context={context} theme={docsTheme}>
            <Plasmantine defaultColorScheme={isDark ? 'dark' : 'light'} theme={DocsTheme}>
                <SchemeWatcher isDark={isDark} />
                <DocsPrimaryColorContext.Provider value={primaryColor}>
                    <div className="sb-unstyled">{children}</div>
                </DocsPrimaryColorContext.Provider>
            </Plasmantine>
        </DocsContainer>
    );
};

const SchemeWatcher = ({isDark}: {isDark: boolean}) => {
    const {setColorScheme} = useMantineColorScheme();
    useEffect(() => {
        setColorScheme(isDark ? 'dark' : 'light');
    }, [isDark]);
    return null;
};
