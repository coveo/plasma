import {DateTimeRangePicker, type DateRangePickerPreset} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';
import dayjs from 'dayjs';

const presets: Record<string, DateRangePickerPreset> = {
    lastHour: {
        label: 'Last hour',
        range: [
            dayjs().subtract(1, 'hour').second(0).millisecond(0).toISOString(),
            dayjs().second(0).millisecond(0).toISOString(),
        ],
    },
    today: {
        label: 'Today',
        range: [dayjs().startOf('day').toISOString(), dayjs().endOf('day').second(0).millisecond(0).toISOString()],
    },
    thisMonth: {
        label: 'This month',
        range: [dayjs().startOf('month').toISOString(), dayjs().endOf('month').second(0).millisecond(0).toISOString()],
    },
};

const meta = {
    title: 'Components/Inputs/DateTimeRangePicker',
    id: 'DateTimeRangePicker',
    component: DateTimeRangePicker,
    parameters: {
        layout: 'centered',
        controls: {
            include: ['timePickerFormat', 'dateFormat', 'presets', 'onChange'],
        },
    },
    args: {
        timePickerFormat: '12h',
        presets,
    },
    argTypes: {
        timePickerFormat: {
            control: 'select',
            options: ['12h', '24h'],
            description: 'Sets 12-hour or 24-hour time entry in both inputs.',
            table: {type: {summary: "'12h' | '24h'"}, defaultValue: {summary: "'12h'"}},
        },
        dateFormat: {
            control: 'text',
            description: 'Sets the dayjs format used to display the start and end values.',
            table: {type: {summary: 'string'}, defaultValue: {summary: 'undefined'}},
        },
        presets: {
            control: 'object',
            description: 'Adds a select of predefined ranges next to the inputs.',
            table: {type: {summary: 'Record<string, DateRangePickerPreset>'}, defaultValue: {summary: 'undefined'}},
        },
        onChange: {
            action: 'changed',
            description: 'Runs when the start or end value changes.',
            table: {
                type: {summary: '(value: DatesRangeValue<DateStringValue | null>) => void'},
                defaultValue: {summary: 'undefined'},
            },
        },
    },
} satisfies Meta<typeof DateTimeRangePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Demo: Story = {
    name: 'DateTimeRangePicker',
};
