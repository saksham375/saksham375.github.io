import * as bin from './bin';
import { SHELL_COMMANDS } from './builtinCommands';

const getMatches = (command: string): string[] => {
  const input = command.trimStart().toLowerCase();
  if (!input || input.includes(' ')) return [];
  return [...Object.keys(bin), ...SHELL_COMMANDS]
    .filter((entry) => entry.startsWith(input) && entry !== input)
    .sort();
};

// The "ghost hint" suffix to show after the current input (e.g. "sum" -> "fetch")
export const getSuggestion = (command: string): string => {
  const input = command.trimStart().toLowerCase();
  const matches = getMatches(command);
  return matches.length ? matches[0].slice(input.length) : '';
};

export const handleTabCompletion = (
  command: string,
  setCommand: React.Dispatch<React.SetStateAction<string>>,
) => {
  const input = command.trimStart().toLowerCase();
  const matches = getMatches(command);

  // If a ghost hint is showing, Tab accepts it (fills the full command)
  if (matches.length > 0 && input && input !== matches[0]) {
    setCommand(matches[0]);
    return;
  }

  // Fallback: legacy single-match completer (kept for safety)
  if (matches.length === 1) {
    setCommand(matches[0]);
  }
};
