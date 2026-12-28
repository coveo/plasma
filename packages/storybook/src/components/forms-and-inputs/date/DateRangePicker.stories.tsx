import {DateRangePicker, type DateRangePickerPreset} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';
import dayjs from 'dayjs';

const presets: Record<string, DateRangePickerPreset> = {
    lastWeek: {
        label: 'Last week',
        range: [
            dayjs().subtract(1, 'week').startOf('week').toISOString(),
            dayjs().subtract(1, 'week').endOf('week').toISOString(),
        ],
    },
    last7Days: {
        label: 'Last 7 days',
        range: [dayjs().subtract(6, 'days').startOf('day').toISOString(), dayjs().endOf('day').toISOString()],
    },
    thisMonth: {
        label: 'This month',
        range: [dayjs().startOf('month').toISOString(), dayjs().endOf('month').toISOString()],
    },
};

const meta = {
    title: 'Components/Inputs/DateRangePicker',
    id: 'DateRangePicker',
    component: DateRangePicker,
    parameters: {
        layout: 'centered',
        controls: {
            include: ['placeholder', 'error', 'presets', 'onChange', 'onCancel'],
        },
    },
    args: {
        placeholder: 'Select date range',
        presets,
    },
    argTypes: {
        placeholder: {
            control: 'text',
            description: 'Sets the text displayed when no date range is selected.',
            table: {type: {summary: 'string'}, defaultValue: {summary: "'Select date range'"}},
        },
        error: {
            control: 'text',
            description: 'Displays an error message below the input.',
            table: {type: {summary: 'string'}, defaultValue: {summary: 'undefined'}},
        },
        presets: {
            control: 'object',
            description: 'Adds a select of predefined date ranges in the popover.',
            table: {type: {summary: 'Record<string, DateRangePickerPreset>'}, defaultValue: {summary: 'undefined'}},
        },
        onChange: {
            action: 'changed',
            description: 'Runs when the user applies a date range.',
            table: {type: {summary: '(dates: DatesRangeValue<string>) => void'}, defaultValue: {summary: 'undefined'}},
        },
        onCancel: {
            action: 'cancelled',
            description: 'Runs when the user selects Cancel in the popover.',
            table: {type: {summary: '() => void'}, defaultValue: {summary: 'undefined'}},
        },
    },
} satisfies Meta<typeof DateRangePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Demo: Story = {
    name: 'DateRangePicker',
};
