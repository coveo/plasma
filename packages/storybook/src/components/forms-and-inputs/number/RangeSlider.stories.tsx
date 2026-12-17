import {RangeSlider} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {Args} from '../../../Args.js';

const meta: Meta<typeof RangeSlider> = {
    title: 'Components/Inputs/RangeSlider',
    id: 'RangeSlider',
    component: RangeSlider,
    decorators: [
        (Story) => (
            <div style={{width: 500}}>
                <Story />
            </div>
        ),
    ],
    parameters: {
        layout: 'centered',
        controls: {
            include: [
                'min',
                'max',
                'step',
                'minRange',
                'marks',
                'disabled',
                'showLabelOnHover',
                'labelAlwaysOn',
                'thumbFromLabel',
                'thumbToLabel',
            ],
        },
    },
    args: {
        defaultValue: [20, 60],
        min: 0,
        max: 100,
        step: 1,
        minRange: 10,
        disabled: false,
        showLabelOnHover: true,
        labelAlwaysOn: false,
        thumbFromLabel: 'Minimum percentage',
        thumbToLabel: 'Maximum percentage',
        marks: [
            {value: 25, label: '25%'},
            {value: 50, label: '50%'},
            {value: 75, label: '75%'},
        ],
    },
    argTypes: {
        min: {
            control: 'number',
            description: 'Sets the minimum selectable value.',
            table: {type: {summary: 'number'}, defaultValue: {summary: '0'}},
        },
        max: {
            control: 'number',
            description: 'Sets the maximum selectable value.',
            table: {type: {summary: 'number'}, defaultValue: {summary: '100'}},
        },
        step: {
            control: 'number',
            description: 'Sets the increment used by dragging and keyboard arrows.',
            table: {type: {summary: 'number'}, defaultValue: {summary: '1'}},
        },
        minRange: {
            control: 'number',
            description: 'Sets the smallest allowed distance between the two thumbs.',
            table: {type: {summary: 'number'}, defaultValue: {summary: '10'}},
        },
        marks: {
            control: 'object',
            description: 'Displays labeled reference points along the track.',
            table: {type: {summary: 'SliderMark[]'}, defaultValue: {summary: 'undefined'}},
        },
        disabled: Args.disabled.type,
        showLabelOnHover: {
            control: 'boolean',
            description: 'Displays the value labels while the slider is hovered.',
            table: {
                defaultValue: {summary: 'true'},
                type: {summary: 'boolean'},
            },
        },
        labelAlwaysOn: {
            control: 'boolean',
            description: 'Keeps the value labels visible.',
            table: {
                defaultValue: {summary: 'false'},
                type: {summary: 'boolean'},
            },
        },
        thumbFromLabel: {
            control: 'text',
            description: 'Provides an accessible name for the first thumb.',
            table: {type: {summary: 'string'}, defaultValue: {summary: 'undefined'}},
        },
        thumbToLabel: {
            control: 'text',
            description: 'Provides an accessible name for the second thumb.',
            table: {type: {summary: 'string'}, defaultValue: {summary: 'undefined'}},
        },
    },
};
export default meta;
type Story = StoryObj<typeof RangeSlider>;

export const Demo: Story = {
    name: 'RangeSlider',
    render: (props) => <RangeSlider {...props} />,
};
