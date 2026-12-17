import {BlankSlate, Button, Chip, Group, Stack, Text, TextInput, Title} from '@coveord/plasma-mantine';
import {IconSearch} from '@coveord/plasma-react-icons';
import {ColorSwatch, Table, useMantineTheme} from '@mantine/core';
import {memo, useDeferredValue, useEffect, useMemo, useState} from 'react';
import {CSSVariable} from '../../../../.storybook/CSSVariable.js';
import {removeScale, type Scheme, useCSSVariables} from '../../../../.storybook/cssVariables.js';
import {OriginBadge} from '../../../../.storybook/OriginBadge.js';
import {Colors} from '../colors/Colors.js';
import {FoundationPage} from '../FoundationPage.js';
import {type CategoryFilter, categoryFilters, getThemeVariables, type ThemeVariable} from './themeVariables.js';
import {getVariableSample} from './VariableSample.js';
import classes from './Variables.module.css';

const originDescriptions = {
    Mantine: 'Defined by Mantine, unchanged in Plasma',
    Plasma: 'Added by Plasma, or a Mantine variable that Plasma gives another value',
};

const isColor = (value = '') => /^(#\w+|rgba?\(.+\)|color-mix\(.+\))$/.test(value);

interface VariableValueProps {
    name: string;
    value: string;
    scheme?: Scheme;
}

/** The value as the theme defines it. When it is another variable, hovering that one shows where it ends up. */
const VariableValue = ({name, value, scheme}: VariableValueProps) => {
    const finalValue = useCSSVariables(scheme)(name);
    const reference = value.match(/^var\((--[\w-]+)\)$/)?.[1];
    return (
        <div className={classes.value}>
            {scheme && <span className={classes.scheme}>{scheme === 'light' ? 'Light' : 'Dark'}</span>}
            {isColor(finalValue) && <ColorSwatch size={16} color={finalValue!} withShadow />}
            {reference ? <CSSVariable name={reference} scheme={scheme} /> : <span>{removeScale(value)}</span>}
        </div>
    );
};

const VariableRow = memo(({variable: {name, origin, values}}: {variable: ThemeVariable}) => (
    <Table.Tr>
        <Table.Td>
            <CSSVariable name={name} />
        </Table.Td>
        <Table.Td>
            <div className={classes.cell}>
                <div>
                    {values.map(({value, scheme}) => (
                        <VariableValue key={scheme ?? 'both'} name={name} value={value} scheme={scheme} />
                    ))}
                </div>
                <div className={classes.sample}>{getVariableSample(name)}</div>
            </div>
        </Table.Td>
        <Table.Td>
            <OriginBadge origin={origin} description={originDescriptions[origin as keyof typeof originDescriptions]} />
        </Table.Td>
    </Table.Tr>
));

/** The filter in the URL of Storybook, which can write its globals after it, as in `#typography&globals=…`. */
const getCategoryFromHash = (): CategoryFilter | undefined => {
    const hash = window.parent.location.hash.slice(1);
    return categoryFilters.find(({id}) => hash.startsWith(id))?.id;
};

interface VariablesProps {
    initialCategory?: CategoryFilter;
}

/** Every variable of the theme. The filter is in the hash of the URL, so it can be shared and survives a reload. */
export const Variables = ({initialCategory = 'all'}: VariablesProps) => {
    const theme = useMantineTheme();
    const variables = useMemo(() => getThemeVariables(theme), [theme]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState<CategoryFilter>(() => getCategoryFromHash() ?? initialCategory);

    useEffect(() => {
        const parent = window.parent;
        const onHashChange = () => setCategory(getCategoryFromHash() ?? initialCategory);
        parent.addEventListener('hashchange', onHashChange);
        return () => parent.removeEventListener('hashchange', onHashChange);
    }, [initialCategory]);

    const filterBy = (id: string) => {
        setCategory(id as CategoryFilter);
        window.parent.location.hash = id;
    };

    // Typing stays quick while the long table catches up.
    const query = useDeferredValue(search.trim().toLowerCase());
    const found = useMemo(
        () =>
            variables.filter(
                ({name, values}) =>
                    name.includes(query) || values.some(({value}) => String(value).toLowerCase().includes(query)),
            ),
        [variables, query],
    );
    const shown = category === 'all' ? found : found.filter((variable) => variable.category === category);

    const clearFilters = () => {
        setSearch('');
        filterBy('all');
    };

    return (
        <FoundationPage
            title="Variables"
            description="Every CSS variable you can use with Plasma. Hover a variable to see its final value, click it to copy its name."
        >
            <Stack gap="sm">
                <TextInput
                    aria-label="Search variables"
                    placeholder="Search by name or value"
                    leftSection={<IconSearch size={16} />}
                    value={search}
                    onChange={(event) => setSearch(event.currentTarget.value)}
                    maw={360}
                />
                <Chip.Group value={category} onChange={(value) => filterBy(value as string)}>
                    <Group gap="xs" className={classes.categories} role="radiogroup" aria-label="Filter by category">
                        {categoryFilters.map(({id, label}) => (
                            <Chip key={id} value={id} size="xs" classNames={{label: classes.category}}>
                                {label}
                            </Chip>
                        ))}
                    </Group>
                </Chip.Group>
                {category === 'colors' && !query && <Colors />}
                <Text size="sm" c="dimmed" aria-live="polite">
                    {shown.length} {shown.length === 1 ? 'variable' : 'variables'}
                </Text>
                {shown.length > 0 ? (
                    <Table.ScrollContainer minWidth={640} type="native">
                        <Table className={`docs-table ${classes.table}`}>
                            <Table.Thead>
                                <Table.Tr>
                                    <Table.Th>Variable</Table.Th>
                                    <Table.Th>Value</Table.Th>
                                    <Table.Th w={110}>Origin</Table.Th>
                                </Table.Tr>
                            </Table.Thead>
                            <Table.Tbody>
                                {shown.map((variable) => (
                                    <VariableRow key={variable.name} variable={variable} />
                                ))}
                            </Table.Tbody>
                        </Table>
                    </Table.ScrollContainer>
                ) : (
                    <BlankSlate>
                        <Title order={4}>No variables match your filters</Title>
                        <Button.Tertiary onClick={clearFilters}>Clear filters</Button.Tertiary>
                    </BlankSlate>
                )}
            </Stack>
        </FoundationPage>
    );
};
