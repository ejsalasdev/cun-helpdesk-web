const DEFAULT_API_URL =
  "https://helpdesk-api-759834802864.us-east1.run.app/api/v1";

export const API_BASE_URL: string =
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_URL;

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
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init.headers,
    },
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
