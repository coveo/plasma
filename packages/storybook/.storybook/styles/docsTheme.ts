import {createTheme} from '@coveord/plasma-mantine';

// The type scale of the docs pages is in `docsPage.css`.
export const createDocsTheme = (primaryColor: string) =>
    createTheme({
        primaryColor,
        lineHeights: {
            xxs: '1.5',
            xs: '1.5',
            sm: '1.5',
            md: '1.5',
            lg: '1.5',
            xl: '1.5',
        },
    });
