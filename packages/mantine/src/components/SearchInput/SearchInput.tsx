import {IconSearch, IconX} from '@coveord/plasma-react-icons';
import {factory, type Factory, TextInput, type TextInputFactory, type TextInputProps, useProps} from '@mantine/core';
import {useDebouncedCallback, useDidUpdate, useMergedRef, useUncontrolled} from '@mantine/hooks';
import {useRef} from 'react';

import {ActionIcon} from '../ActionIcon/ActionIcon.js';

type SearchInputOmittedProps =
    | 'aria-label'
    | 'defaultValue'
    | 'description'
    | 'descriptionProps'
    | 'error'
    | 'errorProps'
    | 'inputWrapperOrder'
    | 'label'
    | 'labelProps'
    | 'leftSection'
    | 'leftSectionPointerEvents'
    | 'leftSectionProps'
    | 'leftSectionWidth'
    | 'loadingPosition'
    | 'onChange'
    | 'rightSection'
    | 'rightSectionPointerEvents'
    | 'rightSectionProps'
    | 'rightSectionWidth'
    | 'success'
    | 'type'
    | 'value'
    | 'withAsterisk';

export interface SearchInputProps extends Omit<TextInputProps, SearchInputOmittedProps> {
    /**
     * Accessible name of the input, required because a search input has no visible label
     */
    'aria-label': string;
    /**
     * Value of the input, for controlled usage
     */
    value?: string;
    /**
     * Initial value of the input, for uncontrolled usage
     *
     * @default ''
     */
    defaultValue?: string;
    /**
     * Function called on every change of the value, without debounce
     *
     * @param value the text in the input
     */
    onChange?: (value: string) => void;
    /**
     * Function called with the text to search for, once the user stops typing for the `debounce` delay.
     * The clear button calls it right away with an empty string.
     *
     * @param value the text to search for
     */
    onSearch?: (value: string) => void;
    /**
     * Delay in milliseconds between the last keystroke and the `onSearch` call
     *
     * @default 300
     */
    debounce?: number;
    /**
     * Function called when the user clicks the clear button
     */
    onClear?: () => void;
}

export type SearchInputStylesNames = TextInputFactory['stylesNames'];

export type SearchInputFactory = Factory<{
    props: SearchInputProps;
    ref: HTMLInputElement;
    stylesNames: SearchInputStylesNames;
    variant: TextInputFactory['variant'];
}>;

const defaultProps = {
    autoComplete: 'off',
    debounce: 300,
} satisfies Partial<SearchInputProps>;

export const SearchInput = factory<SearchInputFactory>((props) => {
    const {value, defaultValue, onChange, onSearch, debounce, onClear, disabled, readOnly, loading, ref, ...others} =
        useProps('SearchInput', defaultProps, props);
    const inputRef = useRef<HTMLInputElement>(null);
    const clearFocusedRef = useRef(false);
    const mergedRef = useMergedRef(ref, inputRef);
    const [currentValue, setCurrentValue] = useUncontrolled({value, defaultValue, finalValue: '', onChange});
    // Reads the value when the delay ends, so a value changed by the parent in the meantime is never overridden.
    const debouncedSearch = useDebouncedCallback(() => onSearch?.(currentValue), debounce);

    const handleClear = () => {
        debouncedSearch.cancel();
        setCurrentValue('');
        onClear?.();
        onSearch?.('');
        inputRef.current?.focus();
    };

    const clearable = !!currentValue && !disabled && !readOnly;
    const clearVisible = clearable && !loading;

    useDidUpdate(() => {
        // The button was removed while it had the focus, for example because the loader took its place.
        if (!clearVisible && clearFocusedRef.current) {
            clearFocusedRef.current = false;
            inputRef.current?.focus();
        }
    }, [clearVisible]);

    return (
        <TextInput
            {...others}
            ref={mergedRef}
            type="search"
            disabled={disabled}
            readOnly={readOnly}
            loading={loading}
            value={currentValue}
            onChange={(event) => {
                setCurrentValue(event.currentTarget.value);
                debouncedSearch();
            }}
            leftSection={<IconSearch size={16} aria-hidden />}
            rightSection={
                clearable ? (
                    <ActionIcon.Quaternary
                        aria-label="Clear search"
                        onClick={handleClear}
                        onFocus={() => {
                            clearFocusedRef.current = true;
                        }}
                        onBlur={() => {
                            clearFocusedRef.current = false;
                        }}
                    >
                        <IconX aria-hidden />
                    </ActionIcon.Quaternary>
                ) : null
            }
            rightSectionPointerEvents="all"
        />
    );
});

SearchInput.displayName = 'SearchInput';

export namespace SearchInput {
    export type Props = SearchInputProps;
    export type StylesNames = SearchInputStylesNames;
    export type Factory = SearchInputFactory;
}
