import {Box, Code} from '@coveord/plasma-mantine';
import {FoundationWrapper} from '../FoundationWrapper.js';
import {ScaleTable} from '../ScaleTable.js';

const spacings = ['xxs', 'xs', 'sm', 'md', 'lg', 'xl'];

export const Spacings = () => (
    <FoundationWrapper
        description={
            <>
                The spacing values of the Plasma theme. Each one is in a <Code>--mantine-spacing-{'{size}'}</Code>{' '}
                variable.
            </>
        }
    >
        <ScaleTable
            header="Size"
            tokens={spacings.map((size) => ({name: size, variable: `--mantine-spacing-${size}`}))}
            renderPreview={(variable) => (
                <Box w={`var(${variable})`} h={`var(${variable})`} bg="var(--mantine-color-blue-6)" />
            )}
        />
    </FoundationWrapper>
);
