import type {ComponentType} from 'react';
import {Colors} from './colors/Colors.js';
import {Iconography} from './iconography/Iconography.js';
import {Radii} from './radii/Radii.js';
import {Shadows} from './shadows/Shadows.js';
import {Spacings} from './spacings/Spacings.js';
import {Typography} from './typography/Typography.js';
import {Variables} from './variables/Variables.js';

interface FoundationTab {
    /** Also the hash of the tab in the URL. The sections inside a tab start their own id with it. */
    id: string;
    label: string;
    Content: ComponentType;
}

export const foundationTabs = [
    {id: 'colors', label: 'Colors', Content: Colors},
    {id: 'typography', label: 'Typography', Content: Typography},
    {id: 'spacings', label: 'Spacings', Content: Spacings},
    {id: 'radii', label: 'Radii', Content: Radii},
    {id: 'shadows', label: 'Shadows', Content: Shadows},
    {id: 'iconography', label: 'Iconography', Content: Iconography},
    {id: 'variables', label: 'Variables', Content: Variables},
] as const satisfies FoundationTab[];

export type FoundationTabId = (typeof foundationTabs)[number]['id'];
