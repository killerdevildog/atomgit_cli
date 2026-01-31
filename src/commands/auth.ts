import { Command } from 'commander';
import { password } from '@inquirer/prompts';
import { config, tokenSource, userConfigHint } from '../config.js';

export function authCommand(): Command {
  const auth = new Command('auth').description('Authentication');

  auth
    .command('login')
    .description('Authenticate with AtomGit (stores token in user config)')
    .option('-t, --token <token>', 'API token')
    .action(async (options: { token?: string }) => {
      const t = options.token?.trim() || (await password({ message: 'Paste your AtomGit token', mask: '*' })).trim();
      if (!t) {
        // eslint-disable-next-line no-console
        console.error('No token provided.');
        process.exitCode = 1;
        return;
      }
      config.set('token', t);
      // eslint-disable-next-line no-console
      console.log('Token saved to your user config.');
    });

  auth
    .command('logout')
    .description('Remove stored token')
    .action(() => {
      config.delete('token');
      // eslint-disable-next-line no-console
      console.log('Token removed.');
    });

  auth
    .command('status')
    .description('Show auth status')
    .action(async () => {
      const source = tokenSource();
      if (source === 'none') {
        // eslint-disable-next-line no-console
        console.log(`Not authenticated. ${userConfigHint()}`);
        process.exitCode = 1;
        return;
      }

      // Try to fetch username from API
      try {
        const { get } = await import('../http.js');
        const user = await get('/user') as { login?: string; username?: string; name?: string };
        const username = user.login || user.username || user.name || 'Unknown';
        // eslint-disable-next-line no-console
        console.log(`Logged in to api.atomgit.com as ${username} (${source})`);
      } catch (error) {
        // Fallback if API call fails
        // eslint-disable-next-line no-console
        console.log(`Authenticated (token from ${source}).`);
      }
    });

  auth
    .command('token')
    .description('Print a redacted token hint')
    .action(() => {
      const t = config.get('token');
      if (!t) {
        // eslint-disable-next-line no-console
        console.log('No token stored (try `atomgit auth login`).');
        process.exitCode = 1;
        return;
      }
      const redacted = t.length <= 8 ? '********' : `${t.slice(0, 4)}…${t.slice(-4)}`;
      // eslint-disable-next-line no-console
      console.log(redacted);
    });

  return auth;
}
