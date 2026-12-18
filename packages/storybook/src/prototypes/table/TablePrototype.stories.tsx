import type {Meta, StoryObj} from '@storybook/react-vite';
import {PrototypePage, SourcesTable, type SourcesTableProps} from './SourcesTable.js';

/**
 * Clickable prototype of the Table for content sources (Figma "Table - Improvements", Phase I and concepts).
 * One story per state. Everything is built with @coveord/plasma-mantine; pieces Plasma doesn't offer are
 * marked "PROTOTYPE: not in Plasma" in the source.
 */
const meta: Meta<SourcesTableProps> = {
    title: 'Prototypes/Table',
    component: SourcesTable,
    parameters: {layout: 'fullscreen'},
    args: {
        controlPlacement: 'toolbar',
        selection: 'multi',
        sourceNameLines: 1,
        withActionBar: true,
    },
    argTypes: {
        controlPlacement: {control: 'inline-radio', options: ['toolbar', 'header']},
        selection: {control: 'inline-radio', options: ['none', 'single', 'multi']},
        sourceNameLines: {control: 'inline-radio', options: [1, 2]},
        perPage: {control: 'inline-radio', options: [25, 50, 100]},
        initialSelection: {control: false},
        open: {control: false},
    },
    render: (args) => (
        <PrototypePage>
            <SourcesTable key={JSON.stringify(args)} {...args} />
        </PrototypePage>
    ),
};
export default meta;
type Story = StoryObj<SourcesTableProps>;

// Selection

export const SingleSelectionNone: Story = {
    name: 'Single selection · none selected',
    args: {selection: 'single'},
};

export const SingleSelectionOne: Story = {
    name: 'Single selection · one row selected',
    args: {selection: 'single', initialSelection: 'one'},
};

export const MultiSelectionNone: Story = {
    name: 'Multi selection · none selected',
};

export const MultiSelectionSome: Story = {
    name: 'Multi selection · some selected',
    args: {initialSelection: 'some'},
};

export const MultiSelectionAll: Story = {
    name: 'Multi selection · all selected',
    args: {initialSelection: 'all'},
};

// Row ⋯ menu

export const RowMenuFirstRow: Story = {
    name: 'Row ⋯ menu · first row',
    args: {perPage: 25, open: 'rowMenuFirst'},
};

export const RowMenuMiddleRow: Story = {
    name: 'Row ⋯ menu · middle row',
    args: {perPage: 25, open: 'rowMenuMiddle'},
};

export const RowMenuLastRow: Story = {
    name: 'Row ⋯ menu · last row',
    args: {perPage: 25, open: 'rowMenuLast'},
};

export const RowMenuSubmenu: Story = {
    name: 'Row ⋯ menu · submenu open',
    args: {perPage: 25, open: 'rowMenuSubmenu'},
};

export const RowMenuDeleteConfirmation: Story = {
    name: 'Row ⋯ menu · Delete inline confirmation',
    args: {perPage: 25, open: 'rowMenuDeleteConfirm'},
};

// Bulk actions

export const ActionBar: Story = {
    name: 'Selected rows · floating action bar',
    args: {initialSelection: 'some', open: 'actionBarOverflow'},
};

// Rows

export const ExpandableRows: Story = {
    name: 'Expandable rows',
    args: {withExpandableRows: true},
};

export const DisabledRows: Story = {
    name: 'Some rows not selectable',
    args: {withDisabledRows: true, initialSelection: 'some'},
};

// Controls

export const ControlsInToolbar: Story = {
    name: 'Controls · toolbar (default)',
};

export const ControlsInHeader: Story = {
    name: 'Controls · inside the header',
    args: {controlPlacement: 'header'},
};

export const PredicateMenuOpen: Story = {
    name: 'Predicate menu open',
    args: {open: 'predicateMenu'},
};

export const DateRange: Story = {
    name: 'Date range',
    args: {withInitialDateRange: true, open: 'dateRange'},
};

// Data states

export const EmptyNoData: Story = {
    name: 'Empty · no data',
    args: {empty: true},
};

export const NoResults: Story = {
    name: 'No results after filtering',
    args: {initialSearch: 'no source matches this'},
};

export const Loading: Story = {
    name: 'Loading',
    args: {loading: true},
};

export const FullPageStickyHeader: Story = {
    name: 'Full-page height · sticky column header',
    args: {perPage: 100},
};
