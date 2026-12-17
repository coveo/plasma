import {Header, Stack} from '@coveord/plasma-mantine';
import type {ReactNode} from 'react';

interface FoundationSectionProps {
    title: string;
    description?: ReactNode;
    children: ReactNode;
}

/** A titled part of a foundation page. */
export const FoundationSection = ({title, description, children}: FoundationSectionProps) => (
    <Stack>
        <Header variant="secondary" titleComponent="h2" description={description}>
            {title}
        </Header>
        {children}
    </Stack>
);
