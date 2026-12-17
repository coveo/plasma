import {Button} from '@coveord/plasma-mantine/components/Button';
import {Header, type HeaderProps} from '@coveord/plasma-mantine/components/Header';
import type {Meta, StoryObj} from '@storybook/react-vite';

interface HeaderStoryProps {
    docAnchor: string;
    breadcrumbs: string[];
    withActions: boolean;
}

const meta: Meta<HeaderProps & HeaderStoryProps> = {
    title: 'Components/Layout/Header',
    id: 'Header',
    component: Header,
    parameters: {
        layout: 'fullscreen',
    },
    args: {
        title: 'Title',
        description: 'This is a description',
        borderBottom: true,
        docAnchor: 'Documentation Link',
        breadcrumbs: ['Grand Parent', 'Parent'],
        withActions: true,
        variant: undefined,
    } as HeaderProps & HeaderStoryProps,
    argTypes: {
        title: {
            name: 'children',
            control: 'text',
            description: 'Sets the title of the header.',
            table: {
                category: 'Header',
                type: {summary: 'ReactNode'},
                defaultValue: {summary: 'undefined'},
            },
        },
        description: {
            control: 'text',
            description: 'Sets the text displayed below the title.',
            table: {
                category: 'Header',
                type: {summary: 'ReactNode'},
                defaultValue: {summary: 'undefined'},
            },
        },
        borderBottom: {
            control: 'boolean',
            description: 'Displays a border below the header.',
            table: {
                category: 'Header',
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
        variant: {
            control: 'select',
            options: ['primary', 'secondary'],
            description: 'Sets the size of the title and description. Use `primary` for a page header only.',
            table: {
                category: 'Header',
                type: {summary: "'primary' | 'secondary'"},
                defaultValue: {summary: "'primary'"},
            },
        },
        docAnchor: {
            name: 'label',
            control: 'text',
            description:
                'Sets the tooltip text of the documentation link. An empty value removes `Header.DocAnchor` in this example.',
            table: {
                category: 'Header.DocAnchor',
                type: {summary: 'ReactNode'},
                defaultValue: {summary: 'undefined'},
            },
        },
        breadcrumbs: {
            control: 'object',
            description: 'Adds a `Header.BreadcrumbAnchor` for each name in the list in this example.',
            table: {
                category: 'Header.Breadcrumbs',
                type: {summary: 'string[]'},
                defaultValue: {summary: "['Grand Parent', 'Parent']"},
            },
        },
        withActions: {
            control: 'boolean',
            description: 'Adds a `Header.Right` with two buttons in this example.',
            table: {
                category: 'Header.Right',
                type: {summary: 'boolean'},
                defaultValue: {summary: 'true'},
            },
        },
    },
};
export default meta;
type Story = StoryObj<HeaderProps & HeaderStoryProps>;

export const Demo: Story = {
    name: 'Header',
    render: (args) => (
        <Header description={args.description} borderBottom={args.borderBottom} variant={args.variant}>
            {args.breadcrumbs?.length > 0 && (
                <Header.Breadcrumbs>
                    {args.breadcrumbs.map((breadcrumb) => (
                        <Header.BreadcrumbAnchor single={args.breadcrumbs.length === 1} key={breadcrumb}>
                            {breadcrumb}
                        </Header.BreadcrumbAnchor>
                    ))}
                </Header.Breadcrumbs>
            )}
            {args.title}
            {args.docAnchor && <Header.DocAnchor label={args.docAnchor} href="https://about:blank" />}
            {args.withActions && (
                <Header.Right>
                    <Button.Primary>Primary</Button.Primary>
                    <Button.Secondary>Secondary</Button.Secondary>
                </Header.Right>
            )}
        </Header>
    ),
};
