import {Box, Code} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {CSSVariableValue} from '../CSSVariableValue.js';
import {FoundationTable} from '../FoundationTable.js';
import {FoundationWrapper} from '../FoundationWrapper.js';

const meta: Meta = {
    title: 'Foundations/Shadows',
    id: 'shadows',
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

const shadows = ['xs', 'sm', 'md', 'lg', 'xl'];

const getVariableName = (size: string): string => `--mantine-shadow-${size}`;

export const Shadows: Story = {
    render: () => (
        <FoundationWrapper
            title="Shadows"
            description="The Plasma theme defines the following shadow values. Each shadow maps to a CSS variable --mantine-shadow-{size}."
        >
            <FoundationTable
                headers={['Size', 'Variable', 'Value', '']}
                rows={shadows.map((size) => [
                    <Code key="size" fw={600}>
                        {size}
                    </Code>,
                    <Code key="variable" style={{whiteSpace: 'nowrap'}}>
                        {getVariableName(size)}
                    </Code>,
                    // Fits one layer of the shadow per line.
                    <Box key="value" maw={288}>
                        <CSSVariableValue name={getVariableName(size)} />
                    </Box>,
                    <Box
                        key="preview"
                        style={{
                            width: 120,
                            height: 64,
                            margin: 10,
                            backgroundColor: 'var(--mantine-color-white)',
                            borderRadius: 8,
                            boxShadow: `var(${getVariableName(size)})`,
                        }}
                    />,
                ])}
            />
        </FoundationWrapper>
    ),
};
