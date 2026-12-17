import {AppShell} from '@coveord/plasma-mantine/components/AppShell';
import {Center} from '@coveord/plasma-mantine/components/Center';
import {Navigation, useNavigation} from '@coveord/plasma-mantine/components/Navigation';
import {Text} from '@coveord/plasma-mantine/components/Text';
import {IconDatabase, IconHome, IconSettings} from '@coveord/plasma-react-icons';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {CSSProperties, FunctionComponent, PropsWithChildren, useEffect} from 'react';
import {useArgs, useGlobals} from 'storybook/preview-api';

const navigationColors: Record<string, CSSProperties> = {
    teal: {
        '--coveo-navigation-gradient-color': '#18d4bb',
        '--coveo-text-main-menu-selected': '#1CEBCF',
        '--coveo-background-main-menu': 'rgba(7, 123, 107, 0.4)',
    } as CSSProperties,
    blue: {
        '--coveo-navigation-gradient-color': '#00ADFF',
        '--coveo-text-main-menu-selected': '#00ADFF',
        '--coveo-background-main-menu': 'rgba(17, 105, 218, 0.4)',
    } as CSSProperties,
    violet: {
        '--coveo-navigation-gradient-color': '#F05245',
        '--coveo-text-main-menu-selected': '#e3daff',
        '--coveo-background-main-menu': 'rgba(85, 0, 170, 0.4)',
    } as CSSProperties,
};

const meta: Meta<typeof Navigation> = {
    title: 'Components/Navigation/Navigation',
    id: 'Navigation',
    component: Navigation,
    parameters: {
        layout: 'fullscreen',
    },
    argTypes: {
        defaultCollapsed: {
            control: false,
            description:
                'Whether the navigation starts collapsed. Only read on mount; use the `collapsed` control to change it live.',
            table: {
                category: 'Navigation',
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
    },
};
export default meta;
type Story = StoryObj<DemoArgs>;

const Shell: FunctionComponent<
    PropsWithChildren<{collapsedArg: boolean; onCollapsedChange: (collapsed: boolean) => void}>
> = ({children, collapsedArg, onCollapsedChange}) => {
    const {collapsed, toggleCollapsed} = useNavigation();

    // Sync the toggle back to the `collapsed` control.
    useEffect(() => {
        onCollapsedChange(collapsed);
    }, [collapsed]);

    // Sync the `collapsed` control into the navigation.
    useEffect(() => {
        toggleCollapsed(collapsedArg);
    }, [collapsedArg]);

    return (
        <AppShell
            transitionDuration={300}
            navbar={{width: 240, breakpoint: 0, collapsed: {desktop: collapsed}}}
            layout="alt"
            withBorder={false}
        >
            {children}
        </AppShell>
    );
};

const links = ['Home', 'Sources', 'Catalogs', 'Fields', 'Settings'] as const;

interface DemoArgs {
    collapsed: boolean;
    activeLink: string;
    withToggle: boolean;
    toggleDisabled: boolean;
    withFooter: boolean;
}

export const Demo: Story = {
    name: 'Navigation',
    argTypes: {
        activeLink: {
            control: 'select',
            options: links,
            description: 'Selects the `Navigation.Link` that is `active` in this example.',
            table: {
                category: 'Example',
                type: {summary: "'Home' | 'Sources' | 'Catalogs' | 'Fields' | 'Settings'"},
                defaultValue: {summary: "'Home'"},
            },
        },
        collapsed: {
            control: 'boolean',
            description:
                'Collapses the navigation through `useNavigation`, and stays in sync with the toggle, in this example.',
            table: {
                category: 'Example',
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
        withToggle: {
            control: 'boolean',
            description: 'Whether the collapse toggle is rendered.',
            table: {
                category: 'Navigation.SideBar',
                type: {summary: 'boolean'},
                defaultValue: {summary: 'true'},
            },
        },
        toggleDisabled: {
            name: 'toggleProps.disabled',
            control: 'boolean',
            description: 'Disables the collapse toggle.',
            table: {
                category: 'Navigation.SideBar',
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
        withFooter: {
            control: 'boolean',
            description: 'Controls whether the example renders a Settings link in the `footer` slot.',
            table: {
                category: 'Navigation.SideBar',
                type: {summary: 'boolean'},
                defaultValue: {summary: 'true'},
            },
        },
    },
    args: {
        activeLink: 'Home',
        collapsed: false,
        withToggle: true,
        toggleDisabled: false,
        withFooter: true,
    },
    render: (args) => {
        const [{activeLink}, updateArgs] = useArgs<DemoArgs>();
        const [globals] = useGlobals();
        const primaryColor = globals.primaryColor || 'teal';
        const setActive = (link: string) => updateArgs({activeLink: link});

        return (
            <Navigation defaultCollapsed={args.collapsed}>
                <Shell
                    collapsedArg={args.collapsed}
                    onCollapsedChange={(newCollapsed) => updateArgs({collapsed: newCollapsed})}
                >
                    <Navigation.SideBar
                        header={<Logo />}
                        footer={
                            args.withFooter ? (
                                <Navigation.Link
                                    level={1}
                                    label="Settings"
                                    leftSection={<IconSettings size={20} />}
                                    active={activeLink === 'Settings'}
                                    onClick={() => setActive('Settings')}
                                    mx="xs"
                                    w="auto"
                                />
                            ) : undefined
                        }
                        withToggle={args.withToggle}
                        toggleProps={{disabled: args.toggleDisabled}}
                        style={navigationColors[primaryColor]}
                    >
                        <Navigation.Link
                            level={1}
                            label="Home"
                            leftSection={<IconHome size={20} />}
                            active={activeLink === 'Home'}
                            onClick={() => setActive('Home')}
                        />
                        <Navigation.Section leftSection={<IconDatabase size={20} />} label="Content" defaultOpened>
                            <Navigation.Link
                                level={2}
                                label="Sources"
                                active={activeLink === 'Sources'}
                                onClick={() => setActive('Sources')}
                            />
                            <Navigation.Link
                                level={2}
                                label="Catalogs"
                                active={activeLink === 'Catalogs'}
                                onClick={() => setActive('Catalogs')}
                            />
                            <Navigation.Link
                                level={2}
                                label="Fields"
                                badge="new"
                                active={activeLink === 'Fields'}
                                onClick={() => setActive('Fields')}
                            />
                        </Navigation.Section>
                    </Navigation.SideBar>
                    <AppShell.Main>
                        <Center>
                            <Text>{activeLink}</Text>
                        </Center>
                    </AppShell.Main>
                </Shell>
            </Navigation>
        );
    },
};

const Logo = () => (
    <AppShell.Section p="md">
        <svg width="100" height="24" viewBox="0 0 100 24" fill="white">
            <text x="0" y="18" fontSize="16" fontWeight="500">
                My App
            </text>
        </svg>
    </AppShell.Section>
);
