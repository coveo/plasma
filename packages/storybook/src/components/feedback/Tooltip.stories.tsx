import {Tooltip} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {forwardRef, type ComponentPropsWithoutRef} from 'react';

type TooltipStoryArgs = Omit<ComponentPropsWithoutRef<typeof Tooltip>, 'children' | 'opened'> & {
    freezeOpen: boolean;
};

const meta = {
    title: 'Components/Overlays/Tooltip',
    id: 'Tooltip',
    component: Tooltip,
    parameters: {
        layout: 'centered',
    },
    args: {
        label: 'Tooltip',
        freezeOpen: false,
    },
    argTypes: {
        label: {
            control: 'text',
            description: 'Sets the content of the tooltip.',
            table: {
                defaultValue: {summary: 'undefined'},
                type: {summary: 'ReactNode'},
            },
        },
        position: {
            control: 'select',
            options: ['top', 'bottom', 'left', 'right'],
            description: 'Sets the position of the tooltip relative to its target.',
            table: {
                defaultValue: {summary: "'top'"},
                type: {summary: 'FloatingPosition'},
            },
        },
        freezeOpen: {
            name: 'opened',
            control: 'boolean',
            description:
                'Keeps the tooltip visible without hovering. When off, the prop is `undefined` in this example.',
            table: {
                defaultValue: {summary: 'undefined'},
                type: {summary: 'boolean'},
            },
        },
    },
} satisfies Meta<TooltipStoryArgs>;
export default meta;
type Story = StoryObj<TooltipStoryArgs>;

const Content = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>((props, ref) => (
    <div
        ref={ref}
        {...props}
        tabIndex={0}
        style={{
            width: 100,
            height: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
            borderRadius: 8,
            backgroundColor: 'var(--mantine-color-blue-2)',
        }}
    >
        Hover me
    </div>
));
Content.displayName = 'HoverMe';

export const Demo: Story = {
    name: 'Tooltip',
    render: ({freezeOpen, label = 'Tooltip', ...props}) => (
        <Tooltip {...props} label={label} opened={freezeOpen ? true : undefined}>
            <Content />
        </Tooltip>
    ),
};
