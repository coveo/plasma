import {Header, Tabs} from '@coveord/plasma-mantine';
import {useEffect, useRef, useState} from 'react';
import {type FoundationTabId, foundationTabs} from './foundationTabs.js';

/** Storybook can write its globals after the hash, as in `#typography&globals=…`. */
const getHash = () => window.parent.location.hash.slice(1).split('&')[0];

/** The tab in the URL of Storybook, from its own hash or the one of a section inside it. */
const getTabFromHash = (): FoundationTabId | undefined => {
    const hash = getHash();
    return foundationTabs.find(({id}) => hash === id || hash.startsWith(`${id}-`))?.id;
};

interface FoundationsProps {
    initialTab?: FoundationTabId;
}

/** Every foundation, one per tab. The tab is in the hash of the URL, so it can be shared and survives a reload. */
export const Foundations = ({initialTab = 'colors'}: FoundationsProps) => {
    const [tab, setTab] = useState<FoundationTabId>(() => getTabFromHash() ?? initialTab);
    const root = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const parent = window.parent;
        const onHashChange = () => setTab((current) => getTabFromHash() ?? current);
        parent.addEventListener('hashchange', onHashChange);
        return () => parent.removeEventListener('hashchange', onHashChange);
    }, []);

    // Storybook scrolls to the section in the URL before its tab is there.
    useEffect(() => {
        document.getElementById(getHash())?.scrollIntoView();
    }, [tab]);

    const openTab = (id: string | null) => {
        setTab(id as FoundationTabId);
        window.parent.location.hash = id ?? '';
        // The tabs stay in view on a long page. The next tab starts at its top.
        if (root.current && root.current.getBoundingClientRect().top < 0) {
            root.current.scrollIntoView();
        }
    };

    return (
        <div className="docs-foundation">
            <Header p={0} mb="lg" description="The design tokens and icons that every Plasma component is built on.">
                Foundations
            </Header>
            <Tabs ref={root} value={tab} onChange={openTab} keepMounted={false}>
                <Tabs.List className="docs-foundation-tabs">
                    {foundationTabs.map(({id, label}) => (
                        <Tabs.Tab key={id} value={id}>
                            {label}
                        </Tabs.Tab>
                    ))}
                </Tabs.List>
                {foundationTabs.map(({id, Content}) => (
                    <Tabs.Panel key={id} value={id}>
                        <Content />
                    </Tabs.Panel>
                ))}
            </Tabs>
        </div>
    );
};
