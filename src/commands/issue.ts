import { Command } from 'commander';
import { get } from '../http.js';

export function issueCommand(): Command {
  const issue = new Command('issue')
    .description('Work with AtomGit issues')
    .option('-R, --repo <repo>', 'Select repository (OWNER/REPO)')
    .addHelpText('after', `
ARGUMENTS
  An issue can be supplied as argument in any of the following formats:
  - by number, e.g. "123"
  - by URL, e.g. "https://atomgit.com/OWNER/REPO/issues/123"

EXAMPLES
  $ atomgit issue list -R owner/repo
  $ atomgit issue view 123 -R owner/repo

LEARN MORE
  Use \`atomgit issue <subcommand> --help\` for more information about a command.
`);

  issue
    .command('list')
    .description('List issues in a repository')
    .option('-R, --repo <repo>', 'Select repository (OWNER/REPO)')
    .option('-s, --state <state>', 'Filter by state: open, closed, all', 'open')
    .option('-L, --limit <number>', 'Maximum number of issues to list', '30')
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

        const issues = await get(`/repos/${options.repo}/issues?${params}`);
        // eslint-disable-next-line no-console
        console.log(JSON.stringify(issues, null, 2));
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Failed to list issues:', error instanceof Error ? error.message : error);
        process.exitCode = 1;
      }
    });

  issue
    .command('view')
    .description('View issue details')
    .argument('<number>', 'Issue number')
    .option('-R, --repo <repo>', 'Select repository (OWNER/REPO)')
    .action(async (number: string, options: { repo?: string }) => {
      if (!options.repo) {
        // eslint-disable-next-line no-console
        console.error('Repository required. Use -R owner/repo');
        process.exitCode = 1;
        return;
      }

      try {
        const issue = await get(`/repos/${options.repo}/issues/${number}`);
        // eslint-disable-next-line no-console
        console.log(JSON.stringify(issue, null, 2));
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Failed to view issue:', error instanceof Error ? error.message : error);
        process.exitCode = 1;
      }
    });

  return issue;
}
