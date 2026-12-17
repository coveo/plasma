import {Header} from '@coveord/plasma-mantine';
import {Stack} from '@mantine/core';
import type {ReactNode} from 'react';
import {PageKind} from '../../../.storybook/PageHeader.js';

interface FoundationWrapperProps {
    title: string;
    description: string;
    children: ReactNode;
}

export const FoundationWrapper = ({title, description, children}: FoundationWrapperProps) => (
    <Stack className="docs-foundation">
        <div>
            <PageKind />
            <Header p={0} description={description}>
                {title}
            </Header>
        </div>
        {children}
    </Stack>
);
