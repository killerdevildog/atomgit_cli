import { Command } from 'commander';
import { get, post, request } from '../http.js';
import { confirm } from '@inquirer/prompts';
import ora from 'ora';

export function repoCommand(): Command {
  const repo = new Command('repo').description('Work with AtomGit repositories');

  repo
    .command('create <name>')
    .description('Create a new repository')
    .option('-d, --description <desc>', 'Description of the repository')
    .option('--public', 'Make the new repository public')
    .option('--private', 'Make the new repository private')
    .action(async (name: string, options: { description?: string; public?: boolean; private?: boolean }) => {
      const spinner = ora('Creating repository...').start();

      const body = {
        name,
        description: options.description || '',
        private: options.private ?? false,
        auto_init: true
      };

      try {
        const result = await post('/user/repos', body) as { html_url?: string; full_name?: string };
        spinner.succeed(`Created repository ${result.full_name}`);
        // eslint-disable-next-line no-console
        console.log(`\n  ${result.html_url}`);
      } catch (error) {
        spinner.fail('Failed to create repository');
        // eslint-disable-next-line no-console
        console.error(error instanceof Error ? error.message : error);
        process.exitCode = 1;
      }
    });

  repo
    .command('delete <repository>')
    .description('Delete a repository')
    .option('-y, --yes', 'Skip confirmation prompt')
    .action(async (repository: string, options: { yes?: boolean }) => {
      if (!options.yes) {
        const confirmed = await confirm({
          message: `Are you sure you want to delete ${repository}? This cannot be undone.`,
          default: false
        });
        if (!confirmed) {
          // eslint-disable-next-line no-console
          console.log('Aborted.');
          return;
        }
      }

      const spinner = ora(`Deleting ${repository}...`).start();

      try {
        const response = await request(`/repos/${repository}`, { method: 'DELETE' });
        if (response.ok || response.status === 204) {
          spinner.succeed(`Deleted repository ${repository}`);
        } else {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
      } catch (error) {
        spinner.fail('Failed to delete repository');
        // eslint-disable-next-line no-console
        console.error(error instanceof Error ? error.message : error);
        process.exitCode = 1;
      }
    });

  repo
    .command('list')
    .description('List your repositories')
    .action(async () => {
      try {
        // AtomGit API v5 endpoint for user repos
        const data = await get('/user/repos');
        // eslint-disable-next-line no-console
        console.log(JSON.stringify(data, null, 2));
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Failed to list repos:', error instanceof Error ? error.message : error);
        process.exitCode = 1;
      }
    });

  repo
    .command('view')
    .description('View repository details')
    .argument('[owner/repo]', 'Repository in owner/repo format')
    .action(async (repoPath?: string) => {
      try {
        if (!repoPath) {
          // eslint-disable-next-line no-console
          console.error('Repository path required (e.g., owner/repo)');
          process.exitCode = 1;
          return;
        }
        // AtomGit API v5 endpoint
        const data = await get(`/repos/${repoPath}`);
        // eslint-disable-next-line no-console
        console.log(JSON.stringify(data, null, 2));
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Failed to view repo:', error instanceof Error ? error.message : error);
        process.exitCode = 1;
      }
    });

  return repo;
}
