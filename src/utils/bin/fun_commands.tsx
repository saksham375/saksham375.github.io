// Local-only fun commands.
// Do not export helpers or data lists: the command registry treats every
// named export from this folder as a command.

import config from '../../../config.json';
import { defaultTheme } from '../api';

const JOKES = [
  'Why do programmers prefer dark mode? Light attracts bugs.',
  'Why did the developer go broke? They used all their cache.',
  'I would tell you a UDP joke, but you might not get it.',
  "A SQL query walks into a bar and asks: 'May I join you?'",
  'Why do Java developers wear glasses? They do not C#.',
  'To understand recursion, you must first understand recursion.',
  'It works on my machine.',
  'There are 10 kinds of people: those who know binary.',
];

const ANSWERS = [
  'Yes.',
  'No.',
  'Maybe.',
  'Very likely.',
  'Ask again after one more coffee.',
  'The data is not sure yet.',
  'Signs point to yes.',
  'Do not count on it.',
];

const ROLL_USAGE =
  'Usage: roll [sides]. Use a whole number from 2 to 100. Example: roll 20';

const pick = (items: string[]): string =>
  items[Math.floor(Math.random() * items.length)];

export const neofetch = async (_args: string[]): Promise<JSX.Element> => {
  const isDark = defaultTheme();
  const resume = config.resume_url.replace(/^https?:\/\//, '');
  const label = 'text-light-green dark:text-dark-green';
  const header = 'text-light-blue dark:text-dark-blue';

  return (
    <div className="whitespace-pre-wrap">
      <span className={header}>
        {`${config.ps1_username}@${config.ps1_hostname}`}
      </span>
      {'\n------------------------\n'}
      <span className={label}>OS:</span>
      {'       PortfolioOS (web)\n'}
      <span className={label}>Shell:</span>
      {'    Next.js 14 static export\n'}
      <span className={label}>Host:</span>
      {`     ${config.ps1_hostname}\n`}
      <span className={label}>Role:</span>
      {'     AI/ML Developer\n'}
      <span className={label}>Theme:</span>
      {`    ${isDark ? 'dark' : 'light'}\n`}
      <span className={label}>Resume:</span>
      {`   ${resume}\n`}
      <span className={label}>Projects:</span>
      {' TruthGuard, Neon-Shield,\n'}
      {'          WealthWise, AI Stock Predictor,\n'}
      {'          Infinite Tic-Tac-Toe'}
    </div>
  );
};

export const coffee = async (_args: string[]): Promise<string> =>
  `      ( (
       ) )
    +---------+
    |         |]
    |  coffee |
    +---------+
Coffee is ready. Now I can compile.`;

export const flip = async (_args: string[]): Promise<string> =>
  `Coin flip: ${Math.random() < 0.5 ? 'Heads' : 'Tails'}`;

export const roll = async (args: string[]): Promise<string> => {
  let sides = 6;

  if (args.length > 0) {
    if (!/^\d+$/.test(args[0])) {
      return ROLL_USAGE;
    }
    sides = Number(args[0]);
    if (sides < 2 || sides > 100) {
      return ROLL_USAGE;
    }
  }

  const result = Math.floor(Math.random() * sides) + 1;
  return `You rolled ${result} on a d${sides}.`;
};

export const ask = async (args: string[]): Promise<string> => {
  if (args.join(' ').trim() === '') {
    return 'Usage: ask [question]. Example: ask should I learn TypeScript?';
  }
  return `Magic 8-ball says: ${pick(ANSWERS)}`;
};

export const joke = async (_args: string[]): Promise<string> => pick(JOKES);
