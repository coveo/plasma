import type {Origin} from './componentOrigins.js';

const descriptions: Record<Origin, string> = {
    Mantine: 'From Mantine, exported unchanged by Plasma',
    Plasma: 'Built by Plasma, or a Mantine component that Plasma customizes',
    ADUI: 'From the Admin UI repository',
};

/** Says where a component comes from, above the title of its page. Its colors are in `styles/docsPage.css`. */
export const OriginBadge = ({origin}: {origin: Origin}) => (
    <span className="origin-badge" data-origin={origin} title={descriptions[origin]}>
        {origin}
    </span>
);
