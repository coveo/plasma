import type {Meta, StoryObj} from '@storybook/react-vite';
import {Colors as ColorPalettes} from '../colors/Colors.js';
import {Variables} from './Variables.js';

const meta: Meta<typeof Variables> = {
    title: 'Foundations/Variables',
    id: 'variables',
    component: Variables,
    tags: ['!dev'],
    parameters: {
        layout: 'padded',
        controls: {
            disable: true,
        },
        // Storybook lists the headings once, and the ones of the palettes come and go with their filter.
        docs: {toc: {disable: true}},
    },
};

export default meta;
type Story = StoryObj<typeof Variables>;

/** The page. The other stories are only there for the visual tests, since the full table is too long for one. */
export const Overview: Story = {
    parameters: {
        chromatic: {disableSnapshot: true},
    },
};

export const Colors: Story = {render: () => <ColorPalettes />};
export const Typography: Story = {args: {initialCategory: 'typography'}};
export const Spacing: Story = {args: {initialCategory: 'spacing'}};
export const Radii: Story = {args: {initialCategory: 'radii'}};
export const Shadows: Story = {args: {initialCategory: 'shadows'}};
