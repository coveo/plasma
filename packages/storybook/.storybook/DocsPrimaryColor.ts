import {createContext, useContext} from 'react';

/**
 * The primary color picked in the Storybook toolbar. The docs pages use their own theme, so a block that wants to follow
 * the picker (such as the pattern wireframes) reads it from here.
 */
export const DocsPrimaryColorContext = createContext<string>('teal');

export const useDocsPrimaryColor = (): string => useContext(DocsPrimaryColorContext);
