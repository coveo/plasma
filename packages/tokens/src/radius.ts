/** The border radius scale. */
export const radius = {
    none: '0px',
    xs: '2px',
    sm: '4px',
    md: '8px',
    lg: '16px',
    xl: '24px',
    xxl: '32px',
} as const;

/** The radius components use when none is specified. */
export const defaultRadius = 'md' satisfies keyof typeof radius;
