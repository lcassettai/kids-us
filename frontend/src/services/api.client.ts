const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

type HttpMethod = 'GET' | 'POST' | 'PATCH';

interface RequestOptions {
    method?: HttpMethod;
    body?: unknown;
}

export class ApiError extends Error {
    status: number;

    constructor(status: number, message: string) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
    }
}

async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const { method = 'GET', body } = options;

    const config: RequestInit = {
        method,
        headers: {
            'Content-Type': 'application/json'
        }
    }

    if (body) {
        config.body = JSON.stringify(body)
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, config);

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const raw = errorData.message
        const message = Array.isArray(raw)
            ? raw.join('\n')
            : raw || response.statusText

        throw new ApiError(response.status, message)
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return response.json();
}

export const apiClient = {
    get<TResponse>(endpoint: string): Promise<TResponse> {
        return request<TResponse>(endpoint, { method: 'GET' });
    },

    post<TResponse, TBody extends object>(endpoint: string, body: TBody): Promise<TResponse> {
        return request<TResponse>(endpoint, { method: 'POST', body });
    },

    patch<TResponse, TBody extends object>(endpoint: string, body: TBody): Promise<TResponse> {
        return request<TResponse>(endpoint, { method: 'PATCH', body });
    },
};