import fetch from 'node-fetch';
import { getBaseUrl, getToken } from './config.js';

export interface HttpOptions {
  method?: string;
  body?: unknown;
  headers?: Record<string, string>;
}

export async function request(path: string, options: HttpOptions = {}) {
  const baseUrl = getBaseUrl();
  const token = getToken();
  
  // Ensure path starts with /api/v5 if not already present
  let apiPath = path;
  if (!path.startsWith('/api/')) {
    apiPath = `/api/v5${path.startsWith('/') ? '' : '/'}${path}`;
  }
  
  const url = `${baseUrl.replace(/\/$/, '')}${apiPath}`;

  const headers: Record<string, string> = {
    'Accept': 'application/json',
    'User-Agent': 'atomgit-cli/0.1.0',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  if (options.body) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(url, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  return response;
}

export async function get(path: string) {
  const response = await request(path);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

export async function post(path: string, body: unknown) {
  const response = await request(path, { method: 'POST', body });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`HTTP ${response.status}: ${response.statusText}\n${text}`);
  }
  return response.json();
}

export async function del(path: string) {
  const response = await request(path, { method: 'DELETE' });
  if (!response.ok && response.status !== 204) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.status === 204 ? null : response.json();
}
