import {Box, Code} from '@coveord/plasma-mantine';
import {FoundationWrapper} from '../FoundationWrapper.js';
import {ScaleTable} from '../ScaleTable.js';

const radii = ['default', 'none', 'xs', 'sm', 'md', 'lg', 'xl', 'xxl'];

export const Radii = () => (
    <FoundationWrapper
        description={
            <>
                The border radius values of the Plasma theme. Each one is in a <Code>--mantine-radius-{'{size}'}</Code>{' '}
                variable.
            </>
        }
    >
        <ScaleTable
            header="Size"
            tokens={radii.map((size) => ({name: size, variable: `--mantine-radius-${size}`}))}
            renderPreview={(variable) => (
                <Box w={64} h={64} bg="var(--mantine-color-blue-6)" style={{borderRadius: `var(${variable})`}} />
            )}
        />
    </FoundationWrapper>
);
