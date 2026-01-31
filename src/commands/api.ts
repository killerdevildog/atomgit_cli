import { Command } from 'commander';
import { request } from '../http.js';

export function apiCommand(): Command {
  const api = new Command('api')
    .description('Make authenticated API requests')
    .argument('<endpoint>', 'API endpoint path (e.g., /api/v1/user)')
    .option('-X, --method <method>', 'HTTP method', 'GET')
    .option('-d, --data <json>', 'JSON data for POST/PATCH/PUT')
    .action(async (endpoint: string, options: { method: string; data?: string }) => {
      try {
        const body = options.data ? JSON.parse(options.data) : undefined;
        const response = await request(endpoint, {
          method: options.method,
          body,
        });

        const text = await response.text();
        // eslint-disable-next-line no-console
        console.log(text);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('API request failed:', error instanceof Error ? error.message : error);
        process.exitCode = 1;
      }
    });

  return api;
}
