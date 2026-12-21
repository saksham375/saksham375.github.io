import * as bin from './bin';
import { SHELL_COMMANDS } from './builtinCommands';

export const commandExists = (command: string) => {
  const commands = [...SHELL_COMMANDS, ...Object.keys(bin)];
  return commands.indexOf(command.split(' ')[0].toLowerCase()) !== -1;
};
