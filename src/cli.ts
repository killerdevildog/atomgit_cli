#!/usr/bin/env node
import { config as loadDotenv } from 'dotenv';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { existsSync } from 'node:fs';
import { Command } from 'commander';
import { authCommand } from './commands/auth.js';
import { apiCommand } from './commands/api.js';
import { repoCommand } from './commands/repo.js';
import { issueCommand } from './commands/issue.js';
import { prCommand } from './commands/pr.js';

// Load .env from user config directory first, then local .env can override
const userEnvPath = join(homedir(), '.config', 'atomgit-cli', '.env');
if (existsSync(userEnvPath)) {
  loadDotenv({ path: userEnvPath });
}
loadDotenv(); // Load local .env if it exists (overrides user config)

const program = new Command();

program
  .name('atomgit')
  .description('AtomGit CLI (gh-like)')
  .version('0.1.0')
  .addHelpText('after', `
EXAMPLES
  $ atomgit repo create my-project --public
  $ atomgit repo list
  $ atomgit issue list -R owner/repo
  $ atomgit pr list -R owner/repo
  $ atomgit api /api/v1/user

LEARN MORE
  Use \`atomgit <command> --help\` for more information about a command.
`);

program.addCommand(authCommand());
program.addCommand(repoCommand());
program.addCommand(issueCommand());
program.addCommand(prCommand());
program.addCommand(apiCommand());

program.parseAsync(process.argv);
