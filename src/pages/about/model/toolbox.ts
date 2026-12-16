/**
 * The author's tools by kind (About page design, Fol. 03.2 Toolbox): the drawers in order, each
 * with its letter (decor) and tools. Tool names are not translated; the kinds' titles are copy:
 * `aboutPage.toolbox.kinds.<kind>`. The list follows the résumé's skills (COPY_LOG.md §3).
 */
export const toolbox = [
  {
    kind: 'languages',
    letter: 'A',
    tools: ['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Sass/SCSS'],
  },
  { kind: 'frameworks', letter: 'B', tools: ['React', 'Next.js', 'Vue 3'] },
  { kind: 'ui', letter: 'C', tools: ['Tailwind CSS', 'shadcn/ui', 'MUI', 'Chart.js'] },
  {
    kind: 'state',
    letter: 'D',
    tools: ['Redux', 'Zustand', 'TanStack Query', 'React Hook Form', 'Zod'],
  },
  { kind: 'design', letter: 'E', tools: ['Figma', 'Storybook', 'WCAG', 'Lighthouse'] },
  {
    kind: 'api',
    letter: 'F',
    tools: [
      'Node.js',
      'NestJS',
      'Express',
      'REST',
      'Swagger/OpenAPI',
      'OAuth 2.0',
      'PostgreSQL',
      'MongoDB',
      'Supabase',
    ],
  },
  {
    kind: 'testing',
    letter: 'G',
    tools: ['Vitest', 'React Testing Library', 'Playwright', 'Selenium'],
  },
  {
    kind: 'devops',
    letter: 'H',
    tools: ['Git', 'GitLab CI/CD', 'Docker', 'Vercel', 'Vite', 'Webpack', 'ESLint', 'Jira'],
  },
  { kind: 'ai', letter: 'I', tools: ['Claude Code', 'Cursor'] },
] as const;
