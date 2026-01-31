import Conf from 'conf';
import os from 'node:os';

export type AgConfig = {
  baseUrl?: string;
  token?: string;
};

/**
 * Stores configuration in user scope (typically ~/.config). Conf sets safe permissions.
 * We additionally avoid putting any default token here; token is set via auth commands.
 */
export const config = new Conf<AgConfig>({
  projectName: 'atomgit-cli',
  schema: {
    baseUrl: { type: 'string' },
    token: { type: 'string' }
  },
  defaults: {
    baseUrl: undefined,
    token: undefined
  }
});

export function getBaseUrl(): string {
  const env = process.env.ATOMGIT_BASE_URL;
  const stored = config.get('baseUrl');
  return env?.trim() || stored?.trim() || 'https://api.atomgit.com';
}

export function getToken(): string | undefined {
  const env = process.env.ATOMGIT_ACCESS_TOKEN;
  const stored = config.get('token');
  return env?.trim() || stored?.trim() || undefined;
}

export function tokenSource(): 'env' | 'config' | 'none' {
  const env = process.env.ATOMGIT_ACCESS_TOKEN;
  if (env && env.trim()) return 'env';
  const stored = config.get('token');
  if (stored && stored.trim()) return 'config';
  return 'none';
}

export function userConfigHint(): string {
  return `Set a token with \`atomgit auth login\` (stores it in your user config) or export ATOMGIT_ACCESS_TOKEN. Config home: ${os.homedir()}/.config/atomgit-cli`;
}

export function maskToken(token: string | undefined): string {
  if (!token) return '(none)';
  if (token.length <= 8) return '*'.repeat(token.length);
  return `${token.slice(0, 4)}…${token.slice(-4)}`;
}
