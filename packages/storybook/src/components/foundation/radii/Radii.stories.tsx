import {Box, Code} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {CSSVariableValue} from '../CSSVariableValue.js';
import {FoundationTable} from '../FoundationTable.js';
import {FoundationWrapper} from '../FoundationWrapper.js';

const meta: Meta = {
    title: 'Foundations/Radii',
    id: 'radii',
    tags: ['!dev'],
    parameters: {
        layout: 'padded',
        controls: {
            disable: true,
        },
    },
};

export default meta;
type Story = StoryObj;

const radiiValues = ['default', 'none', 'xs', 'sm', 'md', 'lg', 'xl', 'xxl'];

const getVariableName = (size: string): string => `--mantine-radius-${size}`;

export const Radii: Story = {
    render: () => (
        <FoundationWrapper
            title="Radii"
            description="The Plasma theme defines the following border radius values. Each radius maps to a CSS variable --mantine-radius-{size}."
        >
            <FoundationTable
                headers={['Size', 'Variable', 'Value', '']}
                rows={radiiValues.map((size) => [
                    <Code key="size" fw={600}>
                        {size}
                    </Code>,
                    <Code key="variable">{getVariableName(size)}</Code>,
                    <CSSVariableValue key="value" name={getVariableName(size)} />,
                    <Box
                        key="preview"
                        style={{
                            width: 64,
                            height: 64,
                            backgroundColor: 'var(--mantine-color-blue-6)',
                            borderRadius: `var(${getVariableName(size)})`,
                        }}
                    />,
                ])}
            />
        </FoundationWrapper>
    ),
};
