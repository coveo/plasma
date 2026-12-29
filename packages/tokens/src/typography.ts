export const fontFamily = 'canada-type-gibson, sans-serif';

export const fontWeights = {
    light: '300',
    normal: '400',
    bold: '500',
} as const;

export type FontWeight = keyof typeof fontWeights;

export const fontSizes = {
    xxs: '10px',
    xs: '12px',
    sm: '14px',
    md: '16px',
    lg: '18px',
    xl: '20px',
} as const;

/** The line height of each font size. */
export const lineHeights = {
    xxs: '1.2',
    xs: '1.16',
    sm: '1.14',
    md: '1.14',
    lg: '1.11',
    xl: '1.2',
} as const;

export interface HeadingStyle {
    fontSize: string;
    lineHeight: string;
    fontWeight: FontWeight;
}

export const headings = {
    h1: {fontSize: '40px', lineHeight: '1.2', fontWeight: 'bold'},
    h2: {fontSize: '32px', lineHeight: '1.35', fontWeight: 'normal'},
    h3: {fontSize: '24px', lineHeight: '1.33', fontWeight: 'bold'},
    h4: {fontSize: '18px', lineHeight: '1.2', fontWeight: 'bold'},
    h5: {fontSize: '16px', lineHeight: '1.25', fontWeight: 'bold'},
    h6: {fontSize: '12px', lineHeight: '1.33', fontWeight: 'bold'},
} as const satisfies Record<string, HeadingStyle>;
