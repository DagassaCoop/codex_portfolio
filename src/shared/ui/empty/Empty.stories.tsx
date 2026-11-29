import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';

import { Button, buttonClassName } from '@/shared/ui/button';
import { GlobeIcon, LockIcon, PencilIcon } from '@/shared/ui/icons';

import { Empty } from './Empty';

/* Kit sheet 04 Data display, Empty: "Tav. VI — in lavorazione" */

const meta = {
  title: 'Data display/Empty',
  component: Empty,
  parameters: { layout: 'padded' },
  args: {
    title: 'Tav. VI — in lavorazione',
    children: 'The drawing is not finished yet. Come back soon, or ask about it.',
    action: (
      <Button variant="secondary" size="sm">
        Ask about it
      </Button>
    ),
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Empty>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Block: Story = {};

/** In a row of buttons, as tall as they are: 44px beside `md`, 36px beside `sm` */
export const Inline: Story = {
  render: () => (
    <div className="cx-stack">
      <div className="cx-inline">
        <a href="#live" className={buttonClassName({ variant: 'secondary' })}>
          <GlobeIcon />
          Live product
        </a>
        <Empty layout="inline" icon={<LockIcon />}>
          Internal product · no public link
        </Empty>
      </div>
      <div className="cx-inline">
        <Empty layout="inline" size="sm" icon={<PencilIcon />}>
          Not built yet
        </Empty>
        <Button variant="secondary" size="sm">
          Details
        </Button>
      </div>
    </div>
  ),
  play: async ({ canvas }) => {
    const note = canvas.getByText('Not built yet').closest('.cx-empty');
    const button = canvas.getByRole('button', { name: 'Details' });
    await expect(note).toHaveClass('cx-empty--inline');
    await expect(note!.getBoundingClientRect().height).toBe(button.getBoundingClientRect().height);
  },
};
