import config from '../../../config.json';

const sumfetch = async (args: string[]): Promise<JSX.Element> => {
  // Left column: terminal-window art. `null` = horizontal separator row.
  const artBody: (string | null)[] = [
    '● ● ●  saksham — zsh',
    null,
    '%  whoami',
    'saksham',
    '%  motto',
    'build · learn · ship',
    '%  ./open resume.pdf',
    '[ok] resume loaded',
    '%  contact --list',
    'email · github · linkedin',
    '%  █',
  ];

  // Right column: structured info, values pulled from config.json
  const link =
    'class="text-light-blue dark:text-dark-blue underline" target="_blank" rel="noopener noreferrer"';
  const label = (l: string) => `     ${l.padEnd(9)}`;

  const info: string[] = [
    'sumfetch',
    '──────────',
    '',
    'ABOUT',
    `${label('user')}${config.name}`,
    `${label('host')}${config.ps1_hostname}`,
    `${label('resume')}<u><a ${link} href="${config.resume_url}">Resume.pdf</a></u>`,
    `${label('repo')}<u><a ${link} href="${config.repo}">github.com/${config.social.github}</a></u>`,
    '',
    'CONTACT',
    `${label('email')}<u><a ${link} href="mailto:${config.email}">${config.email}</a></u>`,
    `${label('github')}<u><a ${link} href="https://github.com/${config.social.github}">${config.social.github}</a></u>`,
    `${label('linkedin')}<u><a ${link} href="https://linkedin.com/in/${config.social.linkedin}">${config.social.linkedin}</a></u>`,
  ];

  // Build the window: content width = widest body row + 2 (one-cell padding each side)
  const innerWidth =
    Math.max(...artBody.filter((r): r is string => r !== null).map((r) => r.length)) + 2;

  const art: string[] = [
    '┌' + '─'.repeat(innerWidth) + '┐',
    ...artBody.map((row) =>
      row === null
        ? '├' + '─'.repeat(innerWidth) + '┤'
        : '│ ' + row.padEnd(innerWidth - 2) + ' │',
    ),
    '└' + '─'.repeat(innerWidth) + '┘',
  ];

  // Zip columns: art padded to fixedWidth + 4-space gap, then info row
  const artWidth = innerWidth + 2;
  const gap = 4;
  const rowCount = Math.max(art.length, info.length);
  const rows: string[] = [];

  for (let i = 0; i < rowCount; i++) {
    const a = i < art.length ? art[i] : '';
    const b = i < info.length ? info[i] : '';
    rows.push(b ? a.padEnd(artWidth + gap) + b : a);
  }

  return <div dangerouslySetInnerHTML={{ __html: rows.join('\n') }} />;
};

export default sumfetch;
