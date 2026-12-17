import type {Origin} from './componentOrigins.js';

const descriptions: Record<Origin, string> = {
    Mantine: 'From Mantine, exported unchanged by Plasma',
    Plasma: 'Built by Plasma, or a Mantine component that Plasma customizes',
    ADUI: 'From the Admin UI repository',
};

interface OriginBadgeProps {
    origin: Origin;
    /** What the origin means, when the badge is not about a component. */
    description?: string;
}

/** Says where a component comes from, above the title of its page, or where a CSS variable comes from. Its colors are in `styles/docsPage.css`. */
export const OriginBadge = ({origin, description = descriptions[origin]}: OriginBadgeProps) => (
    <span className="origin-badge" data-origin={origin} title={description}>
        {origin}
    </span>
);
