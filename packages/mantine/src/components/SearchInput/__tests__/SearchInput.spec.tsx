import {act, render, screen, userEvent} from '@test-utils';
import {createRef, useState} from 'react';

import {SearchInput} from '../SearchInput.js';

describe('SearchInput', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });
    afterEach(() => {
        vi.useRealTimers();
    });

    const setupUser = () => userEvent.setup({advanceTimers: vi.advanceTimersByTime, delay: null});
    const wait = (ms: number) => {
        act(() => {
            vi.advanceTimersByTime(ms);
        });
    };

    it('has an accessible name', () => {
        render(<SearchInput aria-label="Search by name" />);

        expect(screen.getByRole('searchbox', {name: 'Search by name'})).toBeVisible();
    });

    it('disables the browser autocomplete', () => {
        render(<SearchInput aria-label="Search by name" />);

        expect(screen.getByRole('searchbox')).toHaveAttribute('autocomplete', 'off');
    });

    it('forwards the ref to the input', () => {
        const ref = createRef<HTMLInputElement>();
        render(<SearchInput aria-label="Search by name" ref={ref} />);

        expect(ref.current).toBe(screen.getByRole('searchbox'));
    });

    it('calls onChange on every keystroke', async () => {
        const user = setupUser();
        const onChange = vi.fn();
        render(<SearchInput aria-label="Search by name" onChange={onChange} />);

        await user.type(screen.getByRole('searchbox'), 'ab');

        expect(onChange.mock.calls).toEqual([['a'], ['ab']]);
        expect(screen.getByRole('searchbox')).toHaveValue('ab');
    });

    it('calls onSearch once, 300ms after the last keystroke', async () => {
        const user = setupUser();
        const onSearch = vi.fn();
        render(<SearchInput aria-label="Search by name" onSearch={onSearch} />);

        await user.type(screen.getByRole('searchbox'), 'a');
        wait(299);
        await user.type(screen.getByRole('searchbox'), 'b');
        wait(299);
        expect(onSearch).not.toHaveBeenCalled();

        wait(1);
        expect(onSearch.mock.calls).toEqual([['ab']]);
    });

    it('waits for the delay set with debounce', async () => {
        const user = setupUser();
        const onSearch = vi.fn();
        render(<SearchInput aria-label="Search by name" onSearch={onSearch} debounce={1000} />);

        await user.type(screen.getByRole('searchbox'), 'a');
        wait(999);
        expect(onSearch).not.toHaveBeenCalled();

        wait(1);
        expect(onSearch).toHaveBeenCalledWith('a');
    });

    it('does not call onSearch after it is unmounted', async () => {
        const user = setupUser();
        const onSearch = vi.fn();
        const {unmount} = render(<SearchInput aria-label="Search by name" onSearch={onSearch} />);

        await user.type(screen.getByRole('searchbox'), 'a');
        unmount();
        wait(300);

        expect(onSearch).not.toHaveBeenCalled();
    });

    it('searches for the value set by the parent when it changes during the debounce', async () => {
        const user = setupUser();
        const onSearch = vi.fn();
        const Fixture = () => {
            const [value, setValue] = useState('');
            return (
                <>
                    <SearchInput aria-label="Search by name" value={value} onChange={setValue} onSearch={onSearch} />
                    <button onClick={() => setValue('')}>Reset</button>
                </>
            );
        };
        render(<Fixture />);

        await user.type(screen.getByRole('searchbox'), 'a');
        await user.click(screen.getByRole('button', {name: 'Reset'}));
        wait(300);

        expect(onSearch.mock.calls).toEqual([['']]);
    });

    describe('clear button', () => {
        it('shows only when there is a value', async () => {
            const user = setupUser();
            render(<SearchInput aria-label="Search by name" />);
            expect(screen.queryByRole('button', {name: 'Clear search'})).not.toBeInTheDocument();

            await user.type(screen.getByRole('searchbox'), 'a');

            expect(screen.getByRole('button', {name: 'Clear search'})).toBeVisible();
        });

        it('empties the value and returns the focus to the input', async () => {
            const user = setupUser();
            const onChange = vi.fn();
            const onClear = vi.fn();
            render(
                <SearchInput aria-label="Search by name" defaultValue="shoes" onChange={onChange} onClear={onClear} />,
            );

            await user.click(screen.getByRole('button', {name: 'Clear search'}));

            expect(screen.getByRole('searchbox')).toHaveValue('');
            expect(screen.getByRole('searchbox')).toHaveFocus();
            expect(onChange).toHaveBeenCalledWith('');
            expect(onClear).toHaveBeenCalledTimes(1);
            expect(screen.queryByRole('button', {name: 'Clear search'})).not.toBeInTheDocument();
        });

        it('calls onSearch right away and drops the pending search', async () => {
            const user = setupUser();
            const onSearch = vi.fn();
            render(<SearchInput aria-label="Search by name" onSearch={onSearch} />);

            await user.type(screen.getByRole('searchbox'), 'a');
            await user.click(screen.getByRole('button', {name: 'Clear search'}));
            expect(onSearch.mock.calls).toEqual([['']]);

            wait(300);
            expect(onSearch).toHaveBeenCalledTimes(1);
        });

        it.each([{disabled: true}, {readOnly: true}])('does not show when the input is %o', (props) => {
            render(<SearchInput aria-label="Search by name" defaultValue="shoes" {...props} />);

            expect(screen.getByRole('searchbox')).toHaveValue('shoes');
            expect(screen.queryByRole('button', {name: 'Clear search'})).not.toBeInTheDocument();
        });

        it('gives the focus back to the input when the loader replaces it', async () => {
            const user = setupUser();
            const Fixture = () => {
                const [loading, setLoading] = useState(false);
                return <SearchInput aria-label="Search by name" loading={loading} onSearch={() => setLoading(true)} />;
            };
            render(<Fixture />);

            await user.type(screen.getByRole('searchbox'), 'a');
            await user.tab();
            expect(screen.getByRole('button', {name: 'Clear search'})).toHaveFocus();

            wait(300);
            expect(screen.queryByRole('button', {name: 'Clear search'})).not.toBeInTheDocument();
            expect(screen.getByRole('searchbox')).toHaveFocus();
        });

        it('does not take the focus from another element when the loader replaces it', async () => {
            const user = setupUser();
            const Fixture = () => {
                const [loading, setLoading] = useState(false);
                return (
                    <>
                        <SearchInput aria-label="Search by name" loading={loading} onSearch={() => setLoading(true)} />
                        <button>Other</button>
                    </>
                );
            };
            render(<Fixture />);

            await user.type(screen.getByRole('searchbox'), 'a');
            await user.tab();
            await user.tab();
            wait(300);

            expect(screen.queryByRole('button', {name: 'Clear search'})).not.toBeInTheDocument();
            expect(screen.getByRole('button', {name: 'Other'})).toHaveFocus();
        });

        it('gives its place to the loader while loading', () => {
            const {rerender} = render(<SearchInput aria-label="Search by name" defaultValue="shoes" loading />);
            expect(screen.queryByRole('button', {name: 'Clear search'})).not.toBeInTheDocument();

            rerender(<SearchInput aria-label="Search by name" defaultValue="shoes" />);
            expect(screen.getByRole('button', {name: 'Clear search'})).toBeVisible();
        });
    });
});
