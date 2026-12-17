/**
 * Where each component with a page comes from, from the Origin column of the "Plasma - Components" sheet.
 * Update it when a component is added, or when Plasma starts or stops customizing a Mantine one.
 */

export type Origin = 'Mantine' | 'Plasma' | 'ADUI';

/** Mantine components that Plasma exports unchanged. */
const mantine = [
    'Breadcrumbs',
    'Card',
    'Checkbox',
    'CloseButton',
    'ColorSwatch',
    'Combobox',
    'DataList',
    'DatePickerInput',
    'Divider',
    'Image',
    'Input',
    'Kbd',
    'List',
    'Loader',
    'MonthPickerInput',
    'MultiSelect',
    'NavLink',
    'Notification',
    'NumberInput',
    'Pagination',
    'Paper',
    'Pill',
    'Popover',
    'Progress',
    'Radio',
    'RangeSlider',
    'ScrollArea',
    'SegmentedControl',
    'Skeleton',
    'Slider',
    'Stepper',
    'Switch',
    'Tabs',
    'Text',
    'Textarea',
    'TextInput',
    'TimePicker',
    'Tooltip',
    'Tree',
    'YearPickerInput',
];

/** Mantine components that Plasma wraps or restyles. Plasma owns how they behave, so they are marked Plasma. */
const plasmaOverrides = [
    'Accordion',
    'ActionIcon',
    'Alert',
    'Anchor',
    'AppShell',
    'Badge',
    'Button',
    'Carousel',
    'Chip',
    'Drawer',
    'Menu',
    'Modal',
    'PasswordInput',
    'Select',
];

/** Components built by Plasma. */
const plasmaOnly = [
    'BlankSlate',
    'BrowserPreview',
    'ChildForm',
    'CodeEditor',
    'Collection',
    'ContextualHelp',
    'CopyToClipboard',
    'DateRangePicker',
    'DateTimeRangePicker',
    'EllipsisText',
    'Facet',
    'Header',
    'InfoToken',
    'InlineConfirm',
    'LastUpdated',
    'Navigation',
    'PrerequisitesList',
    'Prompt',
    'RadioCard',
    'SliderInput',
    'StatusToken',
    'StickyFooter',
    'Table',
];

const origins = new Map<string, Origin>([
    ...mantine.map((name): [string, Origin] => [name, 'Mantine']),
    ...[...plasmaOverrides, ...plasmaOnly].map((name): [string, Origin] => [name, 'Plasma']),
]);

/** The origin of the component a page is about, from its title in the sidebar, such as `Components/Buttons/Button`. */
export const getOrigin = (title: string): Origin | undefined => {
    const [section, , name] = title.split('/');
    return section === 'Components' && name ? origins.get(name) : undefined;
};
