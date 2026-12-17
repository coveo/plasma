import {Stack, Text} from '@coveord/plasma-mantine';
import type {ReactNode} from 'react';

interface FoundationWrapperProps {
    description: ReactNode;
    children: ReactNode;
}

/** The content of a foundation tab. The tab is its title, so it starts with what it is about. */
export const FoundationWrapper = ({description, children}: FoundationWrapperProps) => (
    <Stack gap="xl" pt="md">
        <Text className="docs-foundation-description">{description}</Text>
        {children}
    </Stack>
);
