import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';

import { ArrowRightIcon } from '@/shared/ui/icons';

import { Contents, ContentsItem } from './Contents';

/* Not on the kit sheets: the Projects notebook's contents (desktop spread and tablet slider) */

const ENTRIES = [
  { id: 'I', title: 'Multi-brand iGaming platform' },
  { id: 'II', title: 'Life Focus Tree' },
  { id: 'III', title: 'AngularJS → Vue migration' },
  { id: 'IV', title: 'Sports platform client' },
];

function Folios({ onOpen }: { onOpen?: (index: number) => void }) {
  return (
    <Contents>
      {ENTRIES.map((entry, index) => (
        <ContentsItem
          key={entry.id}
          num={`Project ${entry.id}`}
          title={entry.title}
          end={`fol. ${index + 2}v`}
          onClick={() => onOpen?.(index)}
        />
      ))}
    </Contents>
  );
}

const meta = {
  title: 'Data display/Contents',
  component: Folios,
  args: { onOpen: fn() },
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Folios>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The spread's contents: "Project II", the title, the leader and the folio */
export const WithFolios: Story = {};

/** The slider's contents: the numeral, the title, the leader and an arrow */
export const WithArrows: Story = {
  render: () => (
    <Contents>
      {ENTRIES.map((entry) => (
        <ContentsItem key={entry.id} num={entry.id} title={entry.title} end={<ArrowRightIcon />} />
      ))}
    </Contents>
  ),
};

/** Rows II–IV forced to hover / active / focus */
export const States: Story = {
  render: () => (
    <Contents>
      {ENTRIES.map((entry) => (
        <ContentsItem key={entry.id} num={entry.id} title={entry.title} end={<ArrowRightIcon />} />
      ))}
      <ContentsItem num="V" title="Not open yet" end={<ArrowRightIcon />} disabled />
    </Contents>
  ),
  parameters: {
    pseudo: {
      hover: '.cx-toc > :nth-child(2) .cx-toc-item',
      active: '.cx-toc > :nth-child(3) .cx-toc-item',
      focusVisible: '.cx-toc > :nth-child(4) .cx-toc-item',
    },
  },
};

export const RowsAreButtons: Story = {
  name: 'Test · rows are buttons named by number and title, the end is decor',
  play: async ({ canvas, args, userEvent }) => {
    const rows = canvas.getAllByRole('button');
    await expect(rows).toHaveLength(4);
    await expect(rows[1]).toHaveAccessibleName('Project II Life Focus Tree');
    await userEvent.click(rows[1]!);
    await expect(args.onOpen).toHaveBeenCalledWith(1);
  },
};
