import {Box, Code} from '@coveord/plasma-mantine';
import {FoundationWrapper} from '../FoundationWrapper.js';
import {ScaleTable} from '../ScaleTable.js';

const shadows = ['xs', 'sm', 'md', 'lg', 'xl'];

export const Shadows = () => (
    <FoundationWrapper
        description={
            <>
                The shadow values of the Plasma theme. Each one is in a <Code>--mantine-shadow-{'{size}'}</Code>{' '}
                variable.
            </>
        }
    >
        <ScaleTable
            header="Size"
            tokens={shadows.map((size) => ({name: size, variable: `--mantine-shadow-${size}`}))}
            renderPreview={(variable) => (
                <Box
                    w={120}
                    h={64}
                    m={10}
                    bg="var(--mantine-color-white)"
                    style={{borderRadius: 8, boxShadow: `var(${variable})`}}
                />
            )}
        />
    </FoundationWrapper>
);
