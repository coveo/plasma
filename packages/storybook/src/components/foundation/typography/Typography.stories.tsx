import {Header, Stack, Text} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';
import type {ReactNode} from 'react';
import {FoundationTable} from '../FoundationTable.js';
import {FoundationWrapper} from '../FoundationWrapper.js';

const meta: Meta = {
    title: 'Foundations/Typography',
    id: 'typography',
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

type TypographyToken = {
    name: string;
    fontSize: string;
    lineHeight: string;
    fontWeight: string;
};

const headings: TypographyToken[] = [
    {
        name: 'h1',
        fontSize: '--mantine-h1-font-size',
        lineHeight: '--mantine-h1-line-height',
        fontWeight: '--coveo-fw-bold',
    },
    {
        name: 'h2',
        fontSize: '--mantine-h2-font-size',
        lineHeight: '--mantine-h2-line-height',
        fontWeight: '--coveo-fw-normal',
    },
    {
        name: 'h3',
        fontSize: '--mantine-h3-font-size',
        lineHeight: '--mantine-h3-line-height',
        fontWeight: '--coveo-fw-bold',
    },
    {
        name: 'h4',
        fontSize: '--mantine-h4-font-size',
        lineHeight: '--mantine-h4-line-height',
        fontWeight: '--coveo-fw-bold',
    },
    {
        name: 'h5',
        fontSize: '--mantine-h5-font-size',
        lineHeight: '--mantine-h5-line-height',
        fontWeight: '--coveo-fw-bold',
    },
    {
        name: 'h6',
        fontSize: '--mantine-h6-font-size',
        lineHeight: '--mantine-h6-line-height',
        fontWeight: '--coveo-fw-bold',
    },
];

const textSizes: TypographyToken[] = [
    {
        name: 'xxs',
        fontSize: '--mantine-font-size-xxs',
        lineHeight: '--mantine-line-height-xxs',
        fontWeight: '--coveo-fw-bold',
    },
    {
        name: 'xs',
        fontSize: '--mantine-font-size-xs',
        lineHeight: '--mantine-line-height-xs',
        fontWeight: '--coveo-fw-normal',
    },
    {
        name: 'sm',
        fontSize: '--mantine-font-size-sm',
        lineHeight: '--mantine-line-height-sm',
        fontWeight: '--coveo-fw-bold',
    },
    {
        name: 'md',
        fontSize: '--mantine-font-size-md',
        lineHeight: '--mantine-line-height-md',
        fontWeight: '--coveo-fw-bold',
    },
    {
        name: 'lg',
        fontSize: '--mantine-font-size-lg',
        lineHeight: '--mantine-line-height-lg',
        fontWeight: '--coveo-fw-bold',
    },
    {
        name: 'xl',
        fontSize: '--mantine-font-size-xl',
        lineHeight: '--mantine-line-height-xl',
        fontWeight: '--coveo-fw-bold',
    },
];

const headers = ['Name', 'Font size', 'Line height', 'Font weight', ''];

const getCells = ({name, fontSize, lineHeight, fontWeight}: TypographyToken, preview: ReactNode): ReactNode[] => [
    <Text key="name" fw={600} ff="monospace" size="sm">
        {name}
    </Text>,
    ...[fontSize, lineHeight, fontWeight].map((variable) => (
        <Text key={variable} size="xs" c="dimmed" ff="monospace">
            {variable}
        </Text>
    )),
    preview,
];

export const Typography: Story = {
    render: () => (
        <FoundationWrapper
            title="Typography"
            description="Typography tokens include font sizes and heading presets used across Plasma components."
        >
            <Stack gap="xl">
                <Stack>
                    <Header
                        variant="secondary"
                        description="The Plasma theme defines the following heading sizes. The font family for all headings is canada-type-gibson, sans-serif."
                    >
                        Headings
                    </Header>
                    <FoundationTable
                        headers={headers}
                        rows={headings.map((heading) =>
                            getCells(
                                heading,
                                <Text
                                    style={{
                                        fontSize: `var(${heading.fontSize})`,
                                        lineHeight: `var(${heading.lineHeight})`,
                                        fontWeight: `var(${heading.fontWeight})`,
                                        fontFamily: 'canada-type-gibson, sans-serif',
                                        minWidth: 190,
                                    }}
                                >
                                    Headings
                                </Text>,
                            ),
                        )}
                    />
                </Stack>

                <Stack>
                    <Header
                        variant="secondary"
                        description="The Text component supports the following size values: xxs, xs, sm, md, lg, and xl."
                    >
                        Text Sizes
                    </Header>
                    <FoundationTable
                        headers={headers}
                        rows={textSizes.map((textSize) =>
                            getCells(
                                textSize,
                                <Text
                                    size={textSize.name}
                                    style={{fontFamily: 'canada-type-gibson, sans-serif', minWidth: 190}}
                                >
                                    Text Sizes
                                </Text>,
                            ),
                        )}
                    />
                </Stack>
            </Stack>
        </FoundationWrapper>
    ),
};
