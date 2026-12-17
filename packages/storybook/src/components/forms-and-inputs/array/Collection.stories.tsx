import {enhanceWithCollectionProps, TextInput, useForm} from '@coveord/plasma-mantine';
import {Collection} from '@coveord/plasma-mantine/components/Collection';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {
    BaseInputArgs,
    InputWrapperArgs,
    type BaseInputStoryArgs,
    type InputWrapperStoryArgs,
} from '../InputWrapperArgs.js';
import {withLabelContextualHelpProps} from '../ContextualHelpArgs.js';

interface ContactItem {
    name: string;
    email: string;
}

interface CollectionStoryArgs extends BaseInputStoryArgs, InputWrapperStoryArgs {
    draggable: boolean;
    allowAdd: boolean;
    addLabel: string;
    addDisabledTooltip: string;
}

const meta = {
    title: 'Components/Inputs/Collection',
    id: 'Collection',
    parameters: {
        layout: 'centered',
    },
    args: {
        ...InputWrapperArgs.Args,
        ...BaseInputArgs.Args,
        draggable: true,
        allowAdd: true,
        addLabel: 'Add item',
        addDisabledTooltip: 'Adding item is disabled',
    },
    argTypes: {
        ...InputWrapperArgs.ArgsTypes,
        ...BaseInputArgs.ArgsTypes,
        draggable: {
            control: 'boolean',
            description: 'Lets users reorder the items by dragging them.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
        allowAdd: {
            control: 'boolean',
            description: 'Enables the button that adds an item. A function can decide from the current items.',
            table: {
                type: {summary: 'boolean | ((values: T[]) => boolean)'},
                defaultValue: {summary: 'true'},
            },
        },
        addLabel: {
            control: 'text',
            description: 'Sets the label of the button that adds an item.',
            table: {
                type: {summary: 'ReactNode'},
                defaultValue: {summary: "'Add item'"},
            },
        },
        addDisabledTooltip: {
            control: 'text',
            description: 'Explains why the button that adds an item is disabled.',
            table: {
                type: {summary: 'string'},
                defaultValue: {summary: "'There is already an empty item'"},
            },
        },
    },
} satisfies Meta<CollectionStoryArgs>;
export default meta;
type Story = StoryObj<CollectionStoryArgs>;

interface DemoStoryProps extends CollectionStoryArgs {
    layout: 'Horizontal' | 'Vertical';
    showHeaders: boolean;
}

/**
 * Column-based layout pattern.
 *
 * Use the controls to switch between Horizontal and Vertical layouts, toggle headers, and test disabled/readOnly states.
 *
 * **Important:** When using `disabled` or `readOnly` props, you must pass them to your form inputs via the cell context:
 * ```tsx
 * cell: (item, index, context) => (
 *   <TextInput
 *     {...form.getInputProps(`items.${index}.name`)}
 *     disabled={context.disabled}
 *     readOnly={context.readOnly}
 *   />
 * )
 * ```
 */
export const Demo: StoryObj<DemoStoryProps> = {
    name: 'Collection',
    args: {
        layout: 'Horizontal',
        showHeaders: true,
    },
    argTypes: {
        layout: {
            control: 'select',
            options: ['Horizontal', 'Vertical'],
            description:
                'Sets how the cells of an item are arranged. The options stand for `Collection.Layouts.Horizontal` and `Collection.Layouts.Vertical` in this example.',
            table: {
                type: {summary: 'CollectionLayout'},
                defaultValue: {summary: 'Collection.Layouts.Horizontal'},
            },
        },
        showHeaders: {
            control: 'boolean',
            description: 'Sets the `header` of each item of `columns` in this example.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'true'},
            },
        },
    },
    render: (_props) => {
        const props = withLabelContextualHelpProps(_props);
        const form = useForm({
            initialValues: {
                contacts: [
                    {name: 'Alice Smith', email: 'alice@example.com'},
                    {name: 'Bob Johnson', email: 'bob@example.com'},
                ],
            },
            validate: {
                contacts: {
                    name: (value) => (value ? null : 'Name is required'),
                    email: (value) => (/^\S+@\S+\.\S+$/.test(value) ? null : 'Invalid email'),
                },
            },
            validateInputOnBlur: true,
            enhanceGetInputProps: (payload) => ({
                ...enhanceWithCollectionProps(payload, 'contacts'),
                readOnly: props.readOnly,
                disabled: props.disabled,
            }),
        });

        const layoutComponent =
            props.layout === 'Vertical' ? Collection.Layouts.Vertical : Collection.Layouts.Horizontal;

        return (
            <Collection<ContactItem>
                {...form.getInputProps('contacts')}
                w={props.layout === 'Vertical' ? 400 : 600}
                label={props.label}
                description={props.description}
                draggable={props.draggable}
                disabled={props.disabled}
                readOnly={props.readOnly}
                required={props.required}
                allowAdd={props.allowAdd}
                addLabel={props.addLabel}
                addDisabledTooltip={props.addDisabledTooltip}
                error={props.error}
                newItem={{name: '', email: ''}}
                layout={layoutComponent}
                columns={[
                    {
                        header: props.showHeaders ? 'Name' : undefined,
                        cell: (item, index) => (
                            <TextInput
                                placeholder={props.showHeaders ? undefined : 'Name'}
                                {...form.getInputProps(`contacts.${index}.name`)}
                            />
                        ),
                        maxSize: 150,
                    },
                    {
                        header: props.showHeaders ? 'Email' : undefined,
                        cell: (item, index) => (
                            <TextInput
                                placeholder={props.showHeaders ? undefined : 'Email'}
                                {...form.getInputProps(`contacts.${index}.email`)}
                            />
                        ),
                    },
                ]}
            />
        );
    },
};

export const CollectionValidationErrors: Story = {
    tags: ['!dev'],
    render: () => {
        const form = useForm({
            initialValues: {
                contacts: [
                    {name: 'Alice Smith', email: 'alice@'},
                    {name: '', email: 'bob@example.com'},
                ],
            },
            initialErrors: {
                'contacts.0.email': 'Invalid email',
                'contacts.1.name': 'Name is required',
            },
            enhanceGetInputProps: (payload) => enhanceWithCollectionProps(payload, 'contacts'),
        });

        return (
            <Collection<ContactItem>
                {...form.getInputProps('contacts')}
                w={600}
                label="Rows stay aligned when a cell shows an error"
                draggable
                newItem={{name: '', email: ''}}
                layout={Collection.Layouts.Horizontal}
                columns={[
                    {
                        header: 'Name',
                        cell: (item, index) => <TextInput {...form.getInputProps(`contacts.${index}.name`)} />,
                        maxSize: 150,
                    },
                    {
                        header: 'Email',
                        cell: (item, index) => <TextInput {...form.getInputProps(`contacts.${index}.email`)} />,
                    },
                ]}
            />
        );
    },
};

export const CollectionReadOnly: Story = {
    tags: ['!dev'],
    render: () => {
        const form = useForm({
            initialValues: {
                contacts: [
                    {name: 'Alice Smith', email: 'alice@example.com'},
                    {name: 'Bob Johnson', email: 'bob@example.com'},
                ],
            },
            enhanceGetInputProps: (payload) => ({
                ...enhanceWithCollectionProps(payload, 'contacts'),
                readOnly: true,
            }),
        });

        return (
            <Collection<ContactItem>
                {...form.getInputProps('contacts')}
                w={600}
                label="Rows stay aligned with headers when read-only"
                draggable
                readOnly
                newItem={{name: '', email: ''}}
                layout={Collection.Layouts.Horizontal}
                columns={[
                    {
                        header: 'Name',
                        cell: (item, index) => <TextInput {...form.getInputProps(`contacts.${index}.name`)} />,
                        maxSize: 150,
                    },
                    {
                        header: 'Email',
                        cell: (item, index) => <TextInput {...form.getInputProps(`contacts.${index}.email`)} />,
                    },
                ]}
            />
        );
    },
};

/**
 * Legacy children render prop pattern.
 *
 * This demonstrates the original API for rendering collection items using a children render function.
 * Use this pattern for maximum flexibility when the column-based layout doesn't fit your needs.
 *
 * With the legacy pattern, the `disabled` and `readOnly` props are handled by the Collection component,
 * which hides the drag handle and remove button. You must manually pass these props to your form inputs.
 */
export const Legacy: Story = {
    args: {},
    render: (_props) => {
        const props = withLabelContextualHelpProps(_props);
        const form = useForm({
            initialValues: {
                contacts: ['Alice Smith', 'Bob Johnson'],
            },
            enhanceGetInputProps: (payload) => ({
                ...enhanceWithCollectionProps(payload, 'contacts'),
                readOnly: props.readOnly,
                disabled: props.disabled,
            }),
            validate: (values) => {
                const errors: Record<string, string> = {};
                values.contacts.forEach((name, index) => {
                    if (!name.trim()) {
                        errors[`contacts.${index}`] = 'Name is required';
                    }
                });
                return errors;
            },
            validateInputOnBlur: true,
        });

        return (
            <Collection<string>
                {...form.getInputProps('contacts')}
                w={400}
                required={props.required}
                draggable={props.draggable}
                addLabel={props.addLabel}
                description={props.description}
                addDisabledTooltip={props.addDisabledTooltip}
                disabled={props.disabled}
                readOnly={props.readOnly}
                label={props.label}
                allowAdd={props.allowAdd}
                newItem=""
                error={props.error}
            >
                {(item, index) => (
                    <TextInput placeholder="Name" {...form.getInputProps(`contacts.${index}`)} style={{flex: 1}} />
                )}
            </Collection>
        );
    },
};
