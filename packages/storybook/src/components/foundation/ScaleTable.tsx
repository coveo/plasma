import {Code} from '@coveord/plasma-mantine';
import type {ReactNode} from 'react';
import {CSSVariable} from '../../../.storybook/CSSVariable.js';
import {useCSSVariables} from '../../../.storybook/cssVariables.js';
import {FoundationTable} from './FoundationTable.js';

interface ScaleTableProps {
    header: string;
    tokens: Array<{name: string; variable: string}>;
    renderPreview: (variable: string) => ReactNode;
}

/** The tokens of a scale, with the value and a sample of each. */
export const ScaleTable = ({header, tokens, renderPreview}: ScaleTableProps) => {
    const getValue = useCSSVariables();
    return (
        <FoundationTable
            headers={[header, 'Variable', 'Value', '']}
            rows={tokens.map(({name, variable}) => [
                <Code key="name" fw={600}>
                    {name}
                </Code>,
                <CSSVariable key="variable" name={variable} />,
                // Fits one layer of a shadow per line.
                <Code key="value" display="inline-block" maw={288}>
                    {getValue(variable)}
                </Code>,
                <div key="preview">{renderPreview(variable)}</div>,
            ])}
        />
    );
};
