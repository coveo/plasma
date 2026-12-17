import {Button, Group, Stepper} from '@coveord/plasma-mantine';
import {StoryObj} from '@storybook/react-vite';
import {useArgs} from 'storybook/preview-api';

const meta = {
    title: 'Components/Navigation/Stepper',
    id: 'Stepper',
    component: Stepper,
    parameters: {
        layout: 'centered',
    },
    argTypes: {
        active: {
            options: [0, 1, 2],
            control: {type: 'select'},
            description: 'Sets the index of the active step, starting at 0.',
            table: {
                category: 'Stepper',
                type: {summary: 'number'},
                defaultValue: {summary: 'undefined'},
            },
        },
        firstStepLabel: {
            name: 'label',
            control: 'text',
            description: 'Sets the label of the first step.',
            table: {
                category: 'Stepper.Step',
                subcategory: 'First step',
                type: {summary: 'ReactNode | StepFragmentComponent'},
                defaultValue: {summary: 'undefined'},
            },
        },
        firstStepDescription: {
            name: 'description',
            control: 'text',
            description: 'Sets the description of the first step.',
            table: {
                category: 'Stepper.Step',
                subcategory: 'First step',
                type: {summary: 'ReactNode | StepFragmentComponent'},
                defaultValue: {summary: 'undefined'},
            },
        },
        secondStepLabel: {
            name: 'label',
            control: 'text',
            description: 'Sets the label of the second step.',
            table: {
                category: 'Stepper.Step',
                subcategory: 'Second step',
                type: {summary: 'ReactNode | StepFragmentComponent'},
                defaultValue: {summary: 'undefined'},
            },
        },
        secondStepDescription: {
            name: 'description',
            control: 'text',
            description: 'Sets the description of the second step.',
            table: {
                category: 'Stepper.Step',
                subcategory: 'Second step',
                type: {summary: 'ReactNode | StepFragmentComponent'},
                defaultValue: {summary: 'undefined'},
            },
        },
        thirdStepLabel: {
            name: 'label',
            control: 'text',
            description: 'Sets the label of the final step.',
            table: {
                category: 'Stepper.Step',
                subcategory: 'Final step',
                type: {summary: 'ReactNode | StepFragmentComponent'},
                defaultValue: {summary: 'undefined'},
            },
        },
        thirdStepDescription: {
            name: 'description',
            control: 'text',
            description: 'Sets the description of the final step.',
            table: {
                category: 'Stepper.Step',
                subcategory: 'Final step',
                type: {summary: 'ReactNode | StepFragmentComponent'},
                defaultValue: {summary: 'undefined'},
            },
        },
    },
    args: {
        active: 1,
        firstStepLabel: 'First step',
        secondStepLabel: 'Second step',
        thirdStepLabel: 'Final step',
    },
    decorators: [
        (Story: any) => (
            <div style={{width: 800}}>
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof Stepper>;

export const Default: Story = {
    name: 'Stepper',
    render: (props: any) => {
        const [{active}, setActive] = useArgs();

        return (
            <Stepper active={active} onStepClick={(stepIndex) => setActive({active: stepIndex})}>
                <Stepper.Step label={props.firstStepLabel} description={props.firstStepDescription}>
                    Step 1 content: Create an account
                </Stepper.Step>
                <Stepper.Step label={props.secondStepLabel} description={props.secondStepDescription}>
                    Step 2 content: Verify email
                </Stepper.Step>
                <Stepper.Step label={props.thirdStepLabel} description={props.thirdStepDescription}>
                    Step 3 content: Get full access
                </Stepper.Step>
                <Stepper.Completed>All steps are complete.</Stepper.Completed>
            </Stepper>
        );
    },
};

export const WithNavigation: Story = {
    render: (props: any) => {
        const [{active}, setActive] = useArgs();

        const nextStep = (current: number) => setActive({active: current < 3 ? current + 1 : current});
        const prevStep = (current: number) => setActive({active: current > 0 ? current - 1 : current});

        return (
            <>
                <Stepper
                    active={active}
                    onStepClick={(stepIndex) => stepIndex <= active && setActive({active: stepIndex})}
                >
                    <Stepper.Step label={props.firstStepLabel} description={props.firstStepDescription}>
                        Step 1 content: Create an account
                    </Stepper.Step>
                    <Stepper.Step label={props.secondStepLabel} description={props.secondStepDescription}>
                        Step 2 content: Verify email
                    </Stepper.Step>
                    <Stepper.Step label={props.thirdStepLabel} description={props.thirdStepDescription}>
                        Step 3 content: Get full access
                    </Stepper.Step>
                    <Stepper.Completed>All steps are complete.</Stepper.Completed>
                </Stepper>

                <Group justify="center" mt="xl">
                    {active > 0 && <Button.Secondary onClick={() => prevStep(active)}>Previous</Button.Secondary>}
                    {active < 3 && <Button.Primary onClick={() => nextStep(active)}>Next</Button.Primary>}
                </Group>
            </>
        );
    },
};
