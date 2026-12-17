import {Box, Text} from '@coveord/plasma-mantine';
import type {CSSProperties, ReactNode} from 'react';

// The docs pages set their own font on `--mantine-font-family`. The headings variable still has the one of Plasma.
const productFont = 'var(--mantine-font-family-headings)';

const TextSample = (style: CSSProperties) => (
    <Text
        component="span"
        style={{
            fontFamily: productFont,
            fontSize: 20,
            fontWeight: 'var(--coveo-fw-normal)',
            whiteSpace: 'nowrap',
            ...style,
        }}
    >
        Aa
    </Text>
);

/** How to draw each kind of variable. Colors have a swatch, and the other variables have nothing to show. */
const samples: Array<[pattern: RegExp, render: (variable: string, size: string) => ReactNode]> = [
    [/-spacing-/, (variable) => <Box w={variable} h={variable} bg="var(--mantine-color-blue-6)" />],
    [/-radius-/, (variable) => <Box w={64} h={64} bg="var(--mantine-color-blue-6)" style={{borderRadius: variable}} />],
    [
        /-shadow-/,
        (variable) => (
            <Box w={96} h={56} my={10} bg="var(--mantine-color-white)" style={{borderRadius: 4, boxShadow: variable}} />
        ),
    ],
    [
        /^--mantine-(h\d)-font-(?:size|weight)$/,
        (_, heading) => (
            <TextSample
                fontSize={`var(--mantine-${heading}-font-size)`}
                fontWeight={`var(--mantine-${heading}-font-weight)`}
                lineHeight={`var(--mantine-${heading}-line-height)`}
            />
        ),
    ],
    [
        /^--mantine-font-size-(\w+)$/,
        (variable, size) => <TextSample fontSize={variable} lineHeight={`var(--mantine-line-height-${size})`} />,
    ],
    [/-font-weight|-fw-/, (variable) => <TextSample fontWeight={variable} />],
    [
        /-font-family/,
        (variable) => <TextSample fontFamily={variable === 'var(--mantine-font-family)' ? productFont : variable} />,
    ],
];

/** A drawing of what a variable is for, such as a box with its radius. */
export const getVariableSample = (name: string): ReactNode => {
    const [pattern, render] = samples.find(([candidate]) => candidate.test(name)) ?? [];
    return render?.(`var(${name})`, pattern?.exec(name)?.[1] ?? '');
};
