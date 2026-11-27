/**
 * The author's tools by kind (About page design, Fol. 03.2 Toolbox): the drawers in order, each
 * with its letter (decor) and tools. Tool names are not translated; the kinds' titles are copy:
 * `aboutPage.toolbox.kinds.<kind>`.
 */
export const toolbox = [
  { kind: 'languages', letter: 'A', tools: ['JavaScript', 'TypeScript', 'HTML', 'CSS'] },
  { kind: 'frameworks', letter: 'B', tools: ['React', 'Next.js', 'Vue', 'AngularJS (legacy)'] },
  {
    kind: 'ui',
    letter: 'C',
    tools: [
      'Base UI',
      'CSS tokens',
      'Tailwind',
      'Motion',
      'Storybook',
      'React Hook Form',
      'next-intl',
      'd3-hierarchy',
    ],
  },
  {
    kind: 'api',
    letter: 'D',
    tools: [
      'Node.js',
      'GraphQL Yoga',
      'Pothos',
      'Prisma',
      'Postgres',
      'zod',
      'OAuth 2',
      'Better Auth',
    ],
  },
  { kind: 'testing', letter: 'E', tools: ['Vitest', 'Playwright'] },
  {
    kind: 'devops',
    letter: 'F',
    tools: [
      'Git',
      'GitLab CI/CD',
      'Docker',
      'Jenkins',
      'Vercel',
      'pnpm',
      'Monorepo',
      'ESLint',
      'Prettier',
      'Stylelint',
      'Steiger',
    ],
  },
  { kind: 'ai', letter: 'G', tools: ['Claude', 'Claude Code', 'MCP'] },
] as const;
