import {createContext, useContext} from 'react';

/**
 * The primary color picked in the Storybook toolbar, for a block of the docs pages that has its own theme, such as the
 * pattern wireframes.
 */
export const DocsPrimaryColorContext = createContext<string>('teal');

export const useDocsPrimaryColor = (): string => useContext(DocsPrimaryColorContext);
