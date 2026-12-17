import {AppShell, Center, type MantineColor} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {ComponentProps, ReactNode} from 'react';

type AppShellArgs = {
    layout: ComponentProps<typeof AppShell>['layout'];
    navBarWidth: number;
    asideWidth: number;
    headerHeight: number;
    withBorder: boolean;
    navbarCollapsed: boolean;
    asideCollapsed: boolean;
    showContentOverflow: boolean;
};

const meta: Meta<AppShellArgs> = {
    title: 'Components/Layout/AppShell',
    id: 'AppShell',
    parameters: {
        layout: 'fullscreen',
    },
    args: {
        headerHeight: 60,
        navBarWidth: 240,
        asideWidth: 300,
        withBorder: false,
        navbarCollapsed: false,
        asideCollapsed: false,
        layout: 'alt',
        showContentOverflow: false,
    },
    argTypes: {
        headerHeight: {
            name: 'header.height',
            control: 'number',
            description: 'Sets the height of the header.',
            table: {
                type: {summary: 'AppShellSize | AppShellResponsiveSize'},
                defaultValue: {summary: '60'},
            },
        },
        navBarWidth: {
            name: 'navbar.width',
            control: 'number',
            description: 'Sets the width of the navbar.',
            table: {
                type: {summary: 'AppShellSize | AppShellResponsiveSize'},
                defaultValue: {summary: '240'},
            },
        },
        asideWidth: {
            name: 'aside.width',
            control: 'number',
            description: 'Sets the width of the aside.',
            table: {
                type: {summary: 'AppShellSize | AppShellResponsiveSize'},
                defaultValue: {summary: 'undefined'},
            },
        },
        withBorder: {
            control: 'boolean',
            description: 'Displays a border between the sections.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
        navbarCollapsed: {
            name: 'navbar.collapsed',
            control: 'boolean',
            description: 'Collapses the navbar. The control sets both `desktop` and `mobile` in this example.',
            table: {
                type: {summary: '{desktop?: boolean; mobile?: boolean}'},
                defaultValue: {summary: 'undefined'},
            },
        },
        asideCollapsed: {
            name: 'aside.collapsed',
            control: 'boolean',
            description: 'Collapses the aside. The control sets both `desktop` and `mobile` in this example.',
            table: {
                type: {summary: '{desktop?: boolean; mobile?: boolean}'},
                defaultValue: {summary: 'undefined'},
            },
        },
        layout: {
            control: 'select',
            options: ['alt', 'default'],
            description:
                'Sets how the sections are arranged. With `alt`, the navbar and the aside take the full height. With `default`, the header and the footer take the full width.',
            table: {
                type: {summary: "'default' | 'alt'"},
                defaultValue: {summary: "'alt'"},
            },
        },
        showContentOverflow: {
            control: 'boolean',
            description: 'Fills `AppShell.Main` with enough content to scroll in this example.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
    },
};
export default meta;
type Story = StoryObj<AppShellArgs>;

const Placeholder = ({children, color}: {children: ReactNode; color: MantineColor}) => (
    <Center
        h="100%"
        bg={color === 'primary' ? 'var(--mantine-primary-color-1)' : `${color}.1`}
        c={color === 'primary' ? 'var(--mantine-primary-color-filled)' : color}
    >
        {children}
    </Center>
);
Placeholder.displayName = 'Placeholder';

export const Demo: Story = {
    name: 'AppShell',
    render: (props) => (
        <AppShell
            layout={props.layout}
            navbar={{
                breakpoint: 0,
                width: props.navBarWidth,
                collapsed: {desktop: props.navbarCollapsed, mobile: props.navbarCollapsed},
            }}
            aside={{
                breakpoint: 0,
                width: props.asideWidth,
                collapsed: {desktop: props.asideCollapsed, mobile: props.asideCollapsed},
            }}
            header={{height: props.headerHeight}}
            withBorder={props.withBorder}
        >
            <AppShell.Header>
                <Placeholder color="yellow">Header</Placeholder>
            </AppShell.Header>
            <AppShell.Main>{props.showContentOverflow ? <ALotOfContent /> : 'Main'}</AppShell.Main>
            <AppShell.Navbar>
                <Placeholder color="primary">Navbar</Placeholder>
            </AppShell.Navbar>
            <AppShell.Aside>
                <Placeholder color="teal">Aside</Placeholder>
            </AppShell.Aside>
        </AppShell>
    ),
};

const ALotOfContent = () => (
    <>
        {Array(500)
            .fill(0)
            .map((_, i) => (
                <div key={i}>Long content</div>
            ))}
    </>
);
