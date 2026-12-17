import {plasmaCSSVariablesResolver} from '@coveord/plasma-mantine';
import {IconLink} from '@coveord/plasma-react-icons';
import {Anchor, ColorSwatch, keys, Stack, Table, Title, useMantineTheme} from '@mantine/core';
import type {MouseEvent} from 'react';
import {CSSVariable} from '../../../../.storybook/CSSVariable.js';
import {removeScale, type Scheme, useCSSVariables} from '../../../../.storybook/cssVariables.js';
import {FoundationWrapper} from '../FoundationWrapper.js';
import classes from './Variables.module.css';

const isColor = (value: string) => /^(#\w+|rgba?\(.+\)|color-mix\(.+\))$/.test(value);

const ColorPreview = ({value = ''}: {value?: string}) =>
    isColor(value) ? <ColorSwatch size={20} color={value} withShadow /> : null;

/** The value as the theme defines it. When it is another variable, hovering that one shows where it ends up. */
const VariableValue = ({value, scheme}: {value: string; scheme?: Scheme}) => {
    const reference = value.match(/^var\((--[\w-]+)\)$/)?.[1];
    return reference ? <CSSVariable name={reference} scheme={scheme} /> : removeScale(value);
};

interface VariableBlockProps {
    id: string;
    title: string;
    variables: Record<string, string>;
    prefix: string;
    scheme?: Scheme;
}

const VariableBlock = ({id, title, variables, prefix, scheme}: VariableBlockProps) => {
    const getValue = useCSSVariables(scheme);
    const names = keys(variables).filter((name) => name.startsWith(prefix));
    if (names.length === 0) {
        return null;
    }
    return (
        <div className={classes.block} id={id}>
            <Anchor
                href={`#${id}`}
                className={classes.anchor}
                onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                    event.preventDefault();
                    window.parent.location.hash = id;
                    document.getElementById(id)?.scrollIntoView({behavior: 'smooth'});
                }}
            >
                <Title order={3} component="h2" display="inline-block">
                    {title}
                </Title>
                <IconLink className={classes.anchorIcon} size={16} />
            </Anchor>
            <Table.ScrollContainer minWidth={500}>
                <Table className={`docs-table ${classes.table}`} mt="xs">
                    <Table.Thead>
                        <Table.Tr>
                            <Table.Th>Variable</Table.Th>
                            <Table.Th>Value</Table.Th>
                            <Table.Th w={64} />
                        </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                        {names.map((name) => (
                            <Table.Tr key={name}>
                                <Table.Td>
                                    <CSSVariable name={name} scheme={scheme} />
                                </Table.Td>
                                <Table.Td>
                                    <VariableValue value={variables[name]} scheme={scheme} />
                                </Table.Td>
                                <Table.Td>
                                    <ColorPreview value={getValue(name)} />
                                </Table.Td>
                            </Table.Tr>
                        ))}
                    </Table.Tbody>
                </Table>
            </Table.ScrollContainer>
        </div>
    );
};

export const Variables = () => {
    const {variables, light, dark} = plasmaCSSVariablesResolver(useMantineTheme());

    return (
        <FoundationWrapper description="The list of all Mantine and Coveo CSS variables available to use in your application.">
            <Stack gap="xl">
                <VariableBlock id="variables-coveo" title="Coveo" variables={variables} prefix="--coveo-" />
                <VariableBlock
                    id="variables-coveo-light"
                    title="Coveo, light color scheme"
                    variables={light}
                    prefix="--coveo-"
                    scheme="light"
                />
                <VariableBlock
                    id="variables-coveo-dark"
                    title="Coveo, dark color scheme"
                    variables={dark}
                    prefix="--coveo-"
                    scheme="dark"
                />
                <VariableBlock id="variables-mantine" title="Mantine" variables={variables} prefix="--mantine-" />
                <VariableBlock
                    id="variables-mantine-light"
                    title="Mantine, light color scheme"
                    variables={light}
                    prefix="--mantine-"
                    scheme="light"
                />
                <VariableBlock
                    id="variables-mantine-dark"
                    title="Mantine, dark color scheme"
                    variables={dark}
                    prefix="--mantine-"
                    scheme="dark"
                />
            </Stack>
        </FoundationWrapper>
    );
};
