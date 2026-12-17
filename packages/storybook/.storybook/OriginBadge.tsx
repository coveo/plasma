// The manager bundle uses the classic JSX runtime, so React has to be in scope explicitly.
import React from 'react';
import type {Origin} from './componentOrigins.js';

const descriptions: Record<Origin, string> = {
    Mantine: 'From Mantine, exported unchanged by Plasma',
    Plasma: 'Built by Plasma, or a Mantine component that Plasma customizes',
    ADUI: 'From the Admin UI repository',
};

/**
 * Says where a component comes from, in the sidebar and above the title of its page. Its colors are in
 * `manager-head.html` for the sidebar and in `styles/docsPage.css` for the pages.
 */
export const OriginBadge = ({origin}: {origin: Origin}) => (
    <span className="origin-badge" data-origin={origin} title={descriptions[origin]}>
        {origin}
    </span>
);
