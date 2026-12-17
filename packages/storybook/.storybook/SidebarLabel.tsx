// The manager bundle uses the classic JSX runtime, so React has to be in scope explicitly.
import React from 'react';
import type {API, HashEntry} from 'storybook/manager-api';
import {getOrigin, type Origin} from './componentOrigins.js';
import {OriginBadge} from './OriginBadge.js';

/** Section, group, then page. The stories listed under a component are deeper. */
const PAGE_DEPTH = 2;

/** The title of the page an entry of the sidebar stands for, if it is a page. */
const getPageTitle = (item: HashEntry, api: API): string | undefined => {
    if (item.depth !== PAGE_DEPTH) {
        return undefined;
    }
    if (item.type === 'component') {
        return api.getData(item.children[0])?.title;
    }
    return 'title' in item ? item.title : undefined;
};

/** The label of an entry in Storybook's own sidebar: its name and, for a component, where it comes from. */
export const renderSidebarLabel = (item: HashEntry, api: API) => {
    const title = getPageTitle(item, api);
    const origin: Origin | undefined = title ? getOrigin(title) : undefined;
    return origin ? (
        <span className="sidebar-label">
            <span>{item.name}</span>
            <OriginBadge origin={origin} />
        </span>
    ) : (
        item.name
    );
};
