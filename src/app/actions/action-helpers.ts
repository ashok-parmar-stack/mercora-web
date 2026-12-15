import { getInternalBackendUrl } from '@/lib/env';

export { getInternalBackendUrl };

export function formatActionError(err: any): string {
  if (err.code === 'ECONNREFUSED' || err.message?.includes('ECONNREFUSED')) {
    if (process.env.VERCEL) {
      return 'Backend service is unreachable from Vercel. Please set INTERNAL_BACKEND_URL in your Vercel Project Environment Variables to your live backend URL.';
    }
    return 'Backend server is not running on port 5001. Please start the NestJS backend.';
  }
  return err.message || 'Unable to connect to authentication server.';
}

export interface ActionResult<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}
