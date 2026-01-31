import { Command } from 'commander';
import { get } from '../http.js';

export function prCommand(): Command {
  const pr = new Command('pr')
    .description('Work with AtomGit pull requests')
    .option('-R, --repo <repo>', 'Select repository (OWNER/REPO)')
    .addHelpText('after', `
ARGUMENTS
  A pull request can be supplied as argument in any of the following formats:
  - by number, e.g. "123"
  - by URL, e.g. "https://atomgit.com/OWNER/REPO/pulls/123"
  - by branch name, e.g. "feature-branch"

EXAMPLES
  $ atomgit pr list -R owner/repo
  $ atomgit pr view 123 -R owner/repo

LEARN MORE
  Use \`atomgit pr <subcommand> --help\` for more information about a command.
`);

  pr
    .command('list')
    .description('List pull requests in a repository')
    .option('-R, --repo <repo>', 'Select repository (OWNER/REPO)')
    .option('-s, --state <state>', 'Filter by state: open, closed, all', 'open')
    .option('-L, --limit <number>', 'Maximum number of PRs to list', '30')
    .action(async (options: { repo?: string; state?: string; limit?: string }) => {
      if (!options.repo) {
        // eslint-disable-next-line no-console
        console.error('Repository required. Use -R owner/repo');
        process.exitCode = 1;
        return;
      }

      try {
        const params = new URLSearchParams();
        params.set('state', options.state ?? 'open');
        params.set('limit', options.limit ?? '30');

        const prs = await get(`/repos/${options.repo}/pulls?${params}`);
        // eslint-disable-next-line no-console
        console.log(JSON.stringify(prs, null, 2));
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Failed to list pull requests:', error instanceof Error ? error.message : error);
        process.exitCode = 1;
      }
    });

  pr
    .command('view')
    .description('View pull request details')
    .argument('<number>', 'Pull request number')
    .option('-R, --repo <repo>', 'Select repository (OWNER/REPO)')
    .action(async (number: string, options: { repo?: string }) => {
      if (!options.repo) {
        // eslint-disable-next-line no-console
        console.error('Repository required. Use -R owner/repo');
        process.exitCode = 1;
        return;
      }

      try {
        const pr = await get(`/repos/${options.repo}/pulls/${number}`);
        // eslint-disable-next-line no-console
        console.log(JSON.stringify(pr, null, 2));
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Failed to view pull request:', error instanceof Error ? error.message : error);
        process.exitCode = 1;
      }
    });

  return pr;
}
