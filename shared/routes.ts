
import { z } from 'zod';
import { bindInfoSchema, garenaResponseSchema, platformInfoSchema, bruteForceStatusSchema } from './schema';

export const api = {
  garena: {
    getBindInfo: {
      method: 'GET' as const,
      path: '/api/bind-info',
      input: z.object({
        access_token: z.string().min(1, "Access token is required")
      }),
      responses: {
        200: bindInfoSchema,
        400: z.object({ error: z.string() }),
        500: z.object({ error: z.string() })
      }
    },
    sendCode: {
      method: 'POST' as const,
      path: '/api/send-code',
      input: z.object({
        access_token: z.string().min(1, "Access token is required"),
        email: z.string().email("Invalid email").optional(),
        security_code: z.string().optional(),
      }),
      responses: {
        200: garenaResponseSchema,
        400: z.object({ error: z.string() }),
        500: z.object({ error: z.string() })
      }
    },
    changeEmail: {
      method: 'POST' as const,
      path: '/api/change-email',
      input: z.object({
        access_token: z.string().min(1, "Access token is required"),
        new_email: z.string().email("Invalid new email"),
        verification_code: z.string().min(1, "Verification code is required"),
        security_code: z.string().optional(),
      }),
      responses: {
        200: garenaResponseSchema,
        400: z.object({ error: z.string() }),
        500: z.object({ error: z.string() })
      }
    },
    cancelRequest: {
      method: 'POST' as const,
      path: '/api/cancel-request',
      input: z.object({
        access_token: z.string().min(1, "Access token is required"),
      }),
      responses: {
        200: garenaResponseSchema,
        400: z.object({ error: z.string() }),
        500: z.object({ error: z.string() })
      }
    },
    getPlatforms: {
      method: 'GET' as const,
      path: '/api/platforms',
      input: z.object({
        access_token: z.string().min(1, "Access token is required"),
      }),
      responses: {
        200: platformInfoSchema,
        400: z.object({ error: z.string() }),
        500: z.object({ error: z.string() })
      }
    },
    verifyIdentity: {
      method: 'POST' as const,
      path: '/api/verify-identity',
      input: z.object({
        access_token: z.string().min(1, "Access token is required"),
        secondary_password: z.string().min(1, "Secondary password is required"),
      }),
      responses: {
        200: garenaResponseSchema,
        400: z.object({ error: z.string() }),
        500: z.object({ error: z.string() })
      }
    },
    unbindIdentity: {
      method: 'POST' as const,
      path: '/api/unbind-identity',
      input: z.object({
        access_token: z.string().min(1, "Access token is required"),
        identity_token: z.string().min(1, "Identity token is required"),
      }),
      responses: {
        200: garenaResponseSchema,
        400: z.object({ error: z.string() }),
        500: z.object({ error: z.string() })
      }
    },
    startBruteForce: {
      method: 'POST' as const,
      path: '/api/brute-force/start',
      input: z.object({
        access_token: z.string().min(1, "Access token is required"),
      }),
      responses: {
        200: z.object({ status: z.string() }),
        400: z.object({ error: z.string() }),
        500: z.object({ error: z.string() })
      }
    },
    stopBruteForce: {
      method: 'POST' as const,
      path: '/api/brute-force/stop',
      input: z.object({}),
      responses: {
        200: z.object({ status: z.string() }),
        400: z.object({ error: z.string() }),
        500: z.object({ error: z.string() })
      }
    },
    getBruteForceStatus: {
      method: 'GET' as const,
      path: '/api/brute-force/status',
      input: z.object({}),
      responses: {
        200: bruteForceStatusSchema,
        400: z.object({ error: z.string() }),
        500: z.object({ error: z.string() })
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
