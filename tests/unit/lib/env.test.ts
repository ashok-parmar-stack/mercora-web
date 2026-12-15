import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { env, getBackendApiBaseUrl, getInternalBackendUrl } from '@/lib/env';
import { APP_CONFIG } from '@/config/app.config';
import { getInternalBackendUrl as serverAuthBackendUrl } from '@/lib/server-auth';
import { getInternalBackendUrl as actionBackendUrl } from '@/app/actions/action-helpers';

describe('Environment & Port Standardization (Phase 1)', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('defaults frontend to port 9000 and backend to port 5001 (never 6000)', () => {
    delete process.env.NEXT_PUBLIC_APP_URL;
    delete process.env.NEXT_PUBLIC_API_URL;
    delete process.env.INTERNAL_BACKEND_URL;

    expect(getInternalBackendUrl()).toBe('http://127.0.0.1:5001');
    expect(APP_CONFIG.appUrl).toBe('http://localhost:9000');
    expect(env.appUrl).toBe('http://localhost:9000');
    expect(env.apiUrl).not.toContain(':6000');
  });

  it('shares a single getInternalBackendUrl implementation across server-auth and actions', () => {
    expect(serverAuthBackendUrl).toBe(getInternalBackendUrl);
    expect(actionBackendUrl).toBe(getInternalBackendUrl);
  });

  it('prefers INTERNAL_BACKEND_URL over relative or public NEXT_PUBLIC_API_URL and strips /api & quotes', () => {
    process.env.INTERNAL_BACKEND_URL = '"https://api.mercora.example.com/api/"';
    process.env.NEXT_PUBLIC_API_URL = '/api';

    expect(getInternalBackendUrl()).toBe('https://api.mercora.example.com');
  });

  it('falls back to absolute NEXT_PUBLIC_API_URL when INTERNAL_BACKEND_URL is unset', () => {
    delete process.env.INTERNAL_BACKEND_URL;
    process.env.NEXT_PUBLIC_API_URL = 'https://staging-api.mercora.example.com/api/';

    expect(getInternalBackendUrl()).toBe('https://staging-api.mercora.example.com');
  });

  it('ignores relative NEXT_PUBLIC_API_URL and falls back to http://127.0.0.1:5001', () => {
    delete process.env.INTERNAL_BACKEND_URL;
    process.env.NEXT_PUBLIC_API_URL = '/api';

    expect(getInternalBackendUrl()).toBe('http://127.0.0.1:5001');
  });

  it('returns /api for browser API requests when NEXT_PUBLIC_API_URL is unset', () => {
    delete process.env.NEXT_PUBLIC_API_URL;
    expect(getBackendApiBaseUrl()).toBe('/api');
  });
});
