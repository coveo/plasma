import {Header} from '@coveord/plasma-mantine';
import type {ReactNode} from 'react';
import {PageKind} from '../../../.storybook/PageHeader.js';

interface FoundationPageProps {
    title: string;
    description: string;
    children: ReactNode;
}

/** A page of the Foundations section, with its title. */
export const FoundationPage = ({title, description, children}: FoundationPageProps) => (
    <div className="docs-foundation">
        <PageKind />
        <Header p={0} mb="lg" description={description}>
            {title}
        </Header>
        {children}
    </div>
);
