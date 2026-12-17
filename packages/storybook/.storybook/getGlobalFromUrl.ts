/** The value of a toolbar global in the `globals` URL param, such as `primaryColor:blue;backgrounds.value:dark`. */
export const getGlobalFromUrl = (name: string): string | undefined =>
    new URLSearchParams(window.location.search)
        .get('globals')
        ?.split(';')
        .map((global) => global.split(':'))
        .find(([key]) => key === name)?.[1];
