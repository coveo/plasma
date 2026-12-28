import {
    Box,
    BoxProps,
    CloseButton,
    Combobox,
    Divider,
    factory,
    Factory,
    Group,
    StylesApiProps,
    Text,
    Title,
    useCombobox,
    useProps,
} from '@mantine/core';
import {useUncontrolled} from '@mantine/hooks';
import {clsx} from 'clsx';
import {FunctionComponent, ReactElement, ReactNode, useEffect, useRef, useState} from 'react';
import {groupOptions} from '../../utils/groupOptions.js';
import {SearchInput} from '../SearchInput/SearchInput.js';
import {DefaultFacetItem} from './DefaultFacetItem.js';
import classes from './Facet.module.css';
import {FacetScrollArea} from './FacetScrollArea.js';
import {FacetData, FacetItem, FacetItemComponent} from './FacetTypes.js';

export type FacetStylesNames =
    | 'facet'
    | 'facetItem'
    | 'facetItems'
    | 'facetHeader'
    | 'searchInput'
    | 'hiddenSearch'
    | 'facetBody'
    | 'facetTitleRow'
    | 'facetTitle'
    | 'facetRemoveButton'
    | 'facetSearch'
    | 'facetControl'
    | 'separator'
    | 'separatorLabel';

export interface FacetProps extends BoxProps, StylesApiProps<FacetFactory> {
    className?: string;
    /**
     * The data to render in the component
     */
    data: FacetData;
    /**
     * Function called when an item is selected or unselected
     *
     * @param values the selected items
     */
    onChange?: (values: string[]) => void;
    /**
     * Function called when the remove icon is clicked.
     */
    onRemove?: () => void;
    /**
     * Initial items selection
     *
     * @default []
     */
    initialSelection?: string[];
    /**
     * Determines if the facet is removable
     *
     * @default false
     */
    removable?: boolean;
    /**
     * Determined items selection
     *
     * @default []
     */
    selection?: string[];
    /**
     * Custom item component
     *
     * @default a checkbox with the label of the item
     */
    itemComponent?: FacetItemComponent;
    /**
     * Function to format the facet item count
     *
     * @param count
     * @default (count) => count.toString()
     */
    itemCountFormatter?: (value: number) => string;
    /**
     * Search input placeholder, also used as its accessible name
     *
     * @default Search
     */
    searchPlaceholder?: string;
    /**
     * Whether to show a loader in the search input, in place of the clear button
     *
     * @default false
     */
    searchLoading?: boolean;
    /**
     * Called when the search query changes, 300ms after the last keystroke or right away when the user clicks the clear button.
     * The items are filtered on every keystroke, without waiting for it.
     *
     * @param value the search query
     */
    onSearch?: (value: string) => void;
    /**
     * Function to filter search results
     *
     * @param query value of the search input
     * @param item the current item
     *
     * @default function that compare the query with the label and value, case-insensitive
     */
    filter?: (query: string, item: FacetItem) => boolean;
    /**
     * Value of the search input. The input shows what the user types right away, and follows this value when it changes
     */
    query?: string;
    /**
     * Nothing found message
     *
     * @default No matching items
     */
    nothingFound?: ReactNode;
    /**
     * Displayed when a list is empty and there is no search query
     *
     * @default No items
     */
    placeholder?: ReactNode;
    /**
     * Facet title
     */
    title?: ReactNode;
    /**
     * Maximum height, only used when there is more than 7 values
     *
     * @default 200
     */
    height?: number | 'auto';
    /**
     * Predefined border-radius value from theme.radius or number for border-radius in px
     *
     * @default md
     */
    radius?: number | string;
    /**
     * Change list component, can be used to add custom scrollbars
     */
    listComponent?: FunctionComponent<any>;
    /**
     * Limit amount of items showed at a time
     *
     * @default Infinity
     */
    limit?: number;
    /**
     * Control the displaying of the search input.
     *
     * @default data.length <= 7
     */
    hideSearch?: boolean;
    __staticSelector?: string;
}

export type FacetFactory = Factory<{
    props: FacetProps;
    ref: HTMLDivElement;
    stylesNames: FacetStylesNames;
}>;

const defaultProps = {
    searchPlaceholder: 'Search',
    nothingFound: 'No matching items',
    placeholder: 'No items',
    height: 200,
    limit: Infinity,
    itemComponent: DefaultFacetItem,
    listComponent: FacetScrollArea,
    removable: false,
} satisfies Partial<FacetProps>;

export const Facet: FunctionComponent<FacetProps> = factory<FacetFactory>((_props) => {
    const props = useProps('Facet', defaultProps, _props);
    const {
        className,
        data,
        onChange,
        onRemove,
        initialSelection = [],
        removable,
        selection,
        itemComponent: ItemComponent,
        listComponent: ListComponent,
        itemCountFormatter,
        searchPlaceholder,
        searchLoading,
        query,
        hideSearch = data.length <= 7,
        onSearch,
        filter = defaultFilter,
        nothingFound,
        placeholder,
        title,
        height,
        radius: _radius,
        __staticSelector,
        classNames: _classNames,
        styles: _styles,
        limit,
        unstyled,
        ref,
        ...others
    } = props;
    const combobox = useCombobox();
    const [search, setSearch] = useState(query ?? '');
    const lastQuery = useRef(query);

    const handleSearch = (value: string) => {
        lastQuery.current = value;
        onSearch?.(value);
    };

    useEffect(() => {
        // When the parent only echoes the last search, the user may already have typed more: keep their text.
        if (query === undefined || query === lastQuery.current) {
            return;
        }
        lastQuery.current = query;
        setSearch(query);
    }, [query]);

    const [_selection, handleSelection] = useUncontrolled({
        value: selection,
        defaultValue: initialSelection,
        finalValue: [],
        onChange,
    });

    const unGroupedItems: ReactElement[] = [];
    const groupedItems: ReactElement[] = [];
    const filteredData = data.filter((item) => filter(search, item)).slice(0, limit);

    const sortedData: FacetData = groupOptions({data: filteredData});

    const handleValueSelect = (val: string) =>
        handleSelection(_selection.includes(val) ? _selection.filter((v) => v !== val) : [..._selection, val]);

    let groupName: string | null = null;

    useEffect(() => {
        combobox.openDropdown();
    }, []);

    sortedData.forEach((item) => {
        const isSelected = _selection.includes(item.value);
        const itemComponent = (
            <Combobox.Option
                aria-selected={isSelected ? true : false}
                value={item.value}
                key={item.value}
                onMouseEnter={() => combobox.resetSelectedOption()}
                className={clsx(classes.facetItem)}
            >
                <ItemComponent data={item} selected={isSelected} countFormatter={itemCountFormatter} />
            </Combobox.Option>
        );

        if (!item.group) {
            unGroupedItems.push(itemComponent);
        } else {
            if (groupName !== item.group) {
                groupName = item.group;
                groupedItems.push(
                    <div className={classes.separator} key={groupName}>
                        <Divider classNames={{label: classes.separatorLabel}} label={groupName} />
                    </div>,
                );
            }
            groupedItems.push(itemComponent);
        }
    });

    if (groupedItems.length > 0 && unGroupedItems.length > 0) {
        unGroupedItems.unshift(
            <div className={classes.separator} key="ungrouped-separator">
                <Divider unstyled={unstyled} classNames={{label: classes.separatorLabel}} />
            </div>,
        );
    }

    return (
        <Box className={clsx(classes.facet, className)} {...others} ref={ref}>
            <Combobox store={combobox} onOptionSubmit={handleValueSelect}>
                <Box className={classes.facetHeader}>
                    <Group wrap="nowrap" justify="space-between" className={classes.facetTitleRow}>
                        {title ? (
                            <Title order={5} className={classes.facetTitle}>
                                {title}
                            </Title>
                        ) : null}
                        {removable ? (
                            <CloseButton
                                onClick={onRemove}
                                className={classes.facetRemoveButton}
                                aria-label="remove facet"
                            />
                        ) : null}
                    </Group>

                    <Combobox.EventsTarget>
                        <SearchInput
                            unstyled={unstyled}
                            value={search}
                            onChange={(value) => {
                                setSearch(value);
                                combobox.updateSelectedOptionIndex();
                            }}
                            onSearch={handleSearch}
                            placeholder={searchPlaceholder}
                            aria-label={searchPlaceholder}
                            loading={searchLoading}
                            aria-hidden={hideSearch}
                            tabIndex={hideSearch ? -1 : undefined}
                            className={clsx(classes.facetSearch, {[classes.hiddenSearch]: hideSearch})}
                        />
                    </Combobox.EventsTarget>
                </Box>
                <div className={classes.facetBody}>
                    <Combobox.EventsTarget>
                        <ListComponent
                            className={classes.facetItems}
                            mah={height}
                            style={{overflow: 'auto', position: 'relative'}}
                            tabIndex={hideSearch ? 0 : undefined}
                        >
                            <Combobox.Options aria-multiselectable="true">
                                {groupedItems.length > 0 || unGroupedItems.length > 0 ? (
                                    <>
                                        {groupedItems}
                                        {unGroupedItems}
                                    </>
                                ) : (
                                    <Combobox.Empty>
                                        <Text c="dimmed" unstyled={unstyled} size="sm" ta="center" my="sm">
                                            {!search && placeholder ? placeholder : nothingFound}
                                        </Text>
                                    </Combobox.Empty>
                                )}
                            </Combobox.Options>
                        </ListComponent>
                    </Combobox.EventsTarget>
                </div>
            </Combobox>
        </Box>
    );
});

Facet.displayName = 'Facet';

const defaultFilter = (query: string, item: FacetItem) =>
    item.label.toLowerCase().trim().includes(query.toLowerCase().trim()) ||
    item.value.toLowerCase().trim().includes(query.toLowerCase().trim());

export namespace Facet {
    export type Props = FacetProps;
    export type StylesNames = FacetStylesNames;
    export type Factory = FacetFactory;
}
