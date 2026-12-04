const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

type ApiError = {
  error?: string;
  fields?: Record<string, string[]>;
};

export class ApiRequestError extends Error {
  fields?: Record<string, string[]>;
  status?: number;

  constructor(message: string, fields?: Record<string, string[]>, status?: number) {
    super(message);
    this.name = 'ApiRequestError';
    this.fields = fields;
    this.status = status;
  }
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      credentials: 'include',
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new ApiRequestError('The service is unavailable. Try again shortly.');
  }

  if (!response.ok) {
    const payload = (await response.json().catch(() => ({}))) as ApiError;
    throw new ApiRequestError(
      payload.error ?? 'Something went wrong. Try again.',
      payload.fields,
      response.status,
    );
  }
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}
