import {Code, Text} from '@coveord/plasma-mantine';
import type {CSSProperties} from 'react';
import {CSSVariable} from '../../../../.storybook/CSSVariable.js';
import {FoundationSection} from '../FoundationSection.js';
import {FoundationTable} from '../FoundationTable.js';
import {FoundationWrapper} from '../FoundationWrapper.js';
import {ScaleTable} from '../ScaleTable.js';

const headings = [
    {name: 'h1', fontWeight: '--coveo-fw-bold'},
    {name: 'h2', fontWeight: '--coveo-fw-normal'},
    {name: 'h3', fontWeight: '--coveo-fw-bold'},
    {name: 'h4', fontWeight: '--coveo-fw-bold'},
    {name: 'h5', fontWeight: '--coveo-fw-bold'},
    {name: 'h6', fontWeight: '--coveo-fw-bold'},
].map((heading) => ({
    ...heading,
    fontSize: `--mantine-${heading.name}-font-size`,
    lineHeight: `--mantine-${heading.name}-line-height`,
}));

const textSizes = ['xxs', 'xs', 'sm', 'md', 'lg', 'xl'].map((name) => ({
    name,
    fontSize: `--mantine-font-size-${name}`,
    lineHeight: `--mantine-line-height-${name}`,
    fontWeight: '--coveo-fw-normal',
}));

const fontWeights = [
    {name: 'Light', variable: '--coveo-fw-light'},
    {name: 'Normal', variable: '--coveo-fw-normal'},
    {name: 'Bold', variable: '--coveo-fw-bold'},
];

const fontFamilies = [
    {name: 'Text', variable: '--mantine-font-family'},
    {name: 'Headings', variable: '--mantine-font-family-headings'},
    {name: 'Monospace', variable: '--mantine-font-family-monospace'},
];

// The docs pages set their own font on `--mantine-font-family`. The headings variable still has the one of Plasma.
const productFont = 'var(--mantine-font-family-headings)';

const Sample = ({children, ...style}: CSSProperties & {children: string}) => (
    <Text style={{fontFamily: productFont, whiteSpace: 'nowrap', ...style}}>{children}</Text>
);

interface TypeScaleProps {
    styles: typeof textSizes;
    sample: string;
}

const TypeScale = ({styles, sample}: TypeScaleProps) => (
    <FoundationTable
        headers={['Name', 'Font size', 'Line height', 'Font weight', '']}
        rows={styles.map(({name, fontSize, lineHeight, fontWeight}) => [
            <Code key="name" fw={600}>
                {name}
            </Code>,
            <CSSVariable key="size" name={fontSize} />,
            <CSSVariable key="height" name={lineHeight} />,
            <CSSVariable key="weight" name={fontWeight} />,
            <Sample
                key="sample"
                fontSize={`var(${fontSize})`}
                lineHeight={`var(${lineHeight})`}
                fontWeight={`var(${fontWeight})`}
            >
                {sample}
            </Sample>,
        ])}
    />
);

export const Typography = () => (
    <FoundationWrapper description="The font sizes, weights and families used across Plasma components. Hover a variable to see its value.">
        <FoundationSection title="Headings">
            <TypeScale styles={headings} sample="Headings" />
        </FoundationSection>
        <FoundationSection
            title="Text sizes"
            description={
                <>
                    The values of the <Code>size</Code> prop of the Text component.
                </>
            }
        >
            <TypeScale styles={textSizes} sample="Text sizes" />
        </FoundationSection>
        <FoundationSection title="Font weights">
            <ScaleTable
                header="Name"
                tokens={fontWeights}
                renderPreview={(variable) => (
                    <Sample fontSize="20px" fontWeight={`var(${variable})`}>
                        Font weight
                    </Sample>
                )}
            />
        </FoundationSection>
        <FoundationSection title="Font families">
            <ScaleTable
                header="Name"
                tokens={fontFamilies}
                renderPreview={(variable) => (
                    <Sample
                        fontSize="20px"
                        fontFamily={variable === '--mantine-font-family' ? productFont : `var(${variable})`}
                    >
                        Font family
                    </Sample>
                )}
            />
        </FoundationSection>
    </FoundationWrapper>
);
