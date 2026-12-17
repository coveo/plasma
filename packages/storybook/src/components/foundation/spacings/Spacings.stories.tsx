import {Box, Code} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {CSSVariableValue} from '../CSSVariableValue.js';
import {FoundationTable} from '../FoundationTable.js';
import {FoundationWrapper} from '../FoundationWrapper.js';

const meta: Meta = {
    title: 'Foundations/Spacings',
    id: 'spacings',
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

const spacings = ['xxs', 'xs', 'sm', 'md', 'lg', 'xl'];

const getVariableName = (size: string): string => `--mantine-spacing-${size}`;

export const Spacings: Story = {
    render: () => (
        <FoundationWrapper
            title="Spacings"
            description="The Plasma theme defines the following spacing values. Each spacing maps to a CSS variable --mantine-spacing-{size}."
        >
            <FoundationTable
                headers={['Size', 'Variable', 'Value', '']}
                rows={spacings.map((size) => [
                    <Code key="size" fw={600}>
                        {size}
                    </Code>,
                    <Code key="variable">{getVariableName(size)}</Code>,
                    <CSSVariableValue key="value" name={getVariableName(size)} />,
                    <Box
                        key="preview"
                        style={{
                            width: `var(${getVariableName(size)})`,
                            height: `var(${getVariableName(size)})`,
                            backgroundColor: 'var(--mantine-color-blue-6)',
                            minWidth: 4,
                        }}
                    />,
                ])}
            />
        </FoundationWrapper>
    ),
};
