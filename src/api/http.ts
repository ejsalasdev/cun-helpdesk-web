const DEFAULT_API_URL =
  "https://helpdesk-api-759834802864.us-east1.run.app/api/v1";

export const API_BASE_URL: string =
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_URL;

const TOKEN_STORAGE_KEY = "techcare_access_token";

export function getStoredToken(): string | null {
  return window.localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredToken(token: string): void {
  window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
}

export function clearStoredToken(): void {
  window.localStorage.removeItem(TOKEN_STORAGE_KEY);
}

export class ApiError extends Error {
  readonly status: number;
  readonly errorCode: string;

  constructor(message: string, status: number, errorCode = "API_ERROR") {
    super(message);
    this.status = status;
    this.errorCode = errorCode;
  }
}

export async function requestJson<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const token = getStoredToken();
  const headers = new Headers(init.headers);
  if (!headers.has("Content-Type") && !(init.body instanceof URLSearchParams)) {
    headers.set("Content-Type", "application/json");
  }
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
  });

  if (!response.ok) {
    let message = `Error HTTP ${response.status}`;
    let errorCode = "HTTP_ERROR";
    try {
      const data = (await response.json()) as {
        detail?: string | Array<{ msg: string }>;
        error_code?: string;
      };
      if (typeof data.detail === "string") {
        message = data.detail;
      } else if (Array.isArray(data.detail) && data.detail.length > 0) {
        message = data.detail.map((item) => item.msg).join(", ");
      }
      if (data.error_code) {
        errorCode = data.error_code;
      }
    } catch {
      // Preserve fallback message if body is not JSON
    }
    throw new ApiError(message, response.status, errorCode);
  }

  if (response.status === 204) {
    return undefined as T;
  }
  return (await response.json()) as T;
}
