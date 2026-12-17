import {Table} from '@mantine/core';
import type {ReactNode} from 'react';

interface FoundationTableProps {
    headers: string[];
    /** One list of cells per row, in the order of the headers. */
    rows: ReactNode[][];
}

/** A reference table of tokens, in the style of the other tables of the docs. */
export const FoundationTable = ({headers, rows}: FoundationTableProps) => (
    <Table.ScrollContainer minWidth={640} type="native">
        <Table className="docs-table">
            <Table.Thead>
                <Table.Tr>
                    {headers.map((header, index) => (
                        <Table.Th key={index}>{header}</Table.Th>
                    ))}
                </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
                {rows.map((cells, index) => (
                    <Table.Tr key={index}>
                        {cells.map((cell, cellIndex) => (
                            <Table.Td key={cellIndex}>{cell}</Table.Td>
                        ))}
                    </Table.Tr>
                ))}
            </Table.Tbody>
        </Table>
    </Table.ScrollContainer>
);
