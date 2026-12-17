import type {Meta, StoryObj} from '@storybook/react-vite';
import {Foundations} from './Foundations.js';

const meta: Meta<typeof Foundations> = {
    title: 'Foundations/Overview',
    id: 'foundations',
    component: Foundations,
    tags: ['!dev'],
    parameters: {
        layout: 'padded',
        controls: {
            disable: true,
        },
        // Storybook lists the headings once, so the list would keep the ones of the first tab.
        docs: {toc: {disable: true}},
    },
};

export default meta;
type Story = StoryObj<typeof Foundations>;

/** The page. The other stories are only there for the visual tests, one per tab. */
export const Overview: Story = {};

export const Typography: Story = {args: {initialTab: 'typography'}};
export const Spacings: Story = {args: {initialTab: 'spacings'}};
export const Radii: Story = {args: {initialTab: 'radii'}};
export const Shadows: Story = {args: {initialTab: 'shadows'}};
export const Iconography: Story = {args: {initialTab: 'iconography'}};
