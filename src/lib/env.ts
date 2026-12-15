const DEFAULT_FRONTEND_URL = 'http://localhost:9000';
const DEFAULT_BACKEND_URL = 'http://127.0.0.1:5001';

function stripQuotes(value?: string): string {
  return value ? value.replace(/^["']|["']$/g, '').trim() : '';
}

function isHttpUrl(value: string): boolean {
  return /^https?:\/\//i.test(value);
}

/**
 * Resolves the server-side backend origin (`http(s)://host[:port]`) without a trailing `/api`
 * or trailing slash. Prioritizes `INTERNAL_BACKEND_URL`, then an absolute `NEXT_PUBLIC_API_URL`,
 * and falls back to `http://127.0.0.1:5001`.
 */
export function getInternalBackendUrl(): string {
  const internal = stripQuotes(process.env.INTERNAL_BACKEND_URL);
  if (internal && isHttpUrl(internal)) {
    return internal.replace(/\/api\/?$/i, '').replace(/\/+$/, '');
  }

  const publicApi = stripQuotes(process.env.NEXT_PUBLIC_API_URL);
  if (publicApi && isHttpUrl(publicApi)) {
    return publicApi.replace(/\/api\/?$/i, '').replace(/\/+$/, '');
  }

  return DEFAULT_BACKEND_URL;
}

/**
 * Resolves the API base URL for browser (`/api` rewrite or configured absolute URL)
 * vs Next.js server rendering (`${INTERNAL_BACKEND_URL}/api`).
 */
export function getBackendApiBaseUrl(): string {
  if (typeof window !== 'undefined') {
    const publicApi = stripQuotes(process.env.NEXT_PUBLIC_API_URL);
    return publicApi ? publicApi.replace(/\/+$/, '') : '/api';
  }
  return `${getInternalBackendUrl()}/api`;
}

export const env = {
  appName: stripQuotes(process.env.NEXT_PUBLIC_APP_NAME) || 'Mercora Deal OS',
  appUrl: (stripQuotes(process.env.NEXT_PUBLIC_APP_URL) || DEFAULT_FRONTEND_URL).replace(/\/+$/, ''),
  apiUrl: stripQuotes(process.env.NEXT_PUBLIC_API_URL) || `${DEFAULT_BACKEND_URL}/api`,
  internalBackendUrl: getInternalBackendUrl(),
  isProduction: process.env.NODE_ENV === 'production',
  isDevelopment: process.env.NODE_ENV === 'development',
  isStaging: process.env.NEXT_PUBLIC_APP_ENV === 'staging',
};
