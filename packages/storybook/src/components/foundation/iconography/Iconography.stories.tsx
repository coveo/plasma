import type {Meta, StoryObj} from '@storybook/react-vite';
import {Iconography} from './Iconography.js';

const meta: Meta<typeof Iconography> = {
    title: 'Foundations/Iconography',
    id: 'iconography',
    component: Iconography,
    tags: ['!dev'],
    parameters: {
        layout: 'padded',
        controls: {
            disable: true,
        },
    },
};

export default meta;
type Story = StoryObj<typeof Iconography>;

export const Overview: Story = {};
