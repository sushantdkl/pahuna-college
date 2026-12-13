import { getCookie } from "@/lib/cookies";

function getApiBaseUrl() {
  const isBrowser = typeof window !== "undefined";
  const configuredOrigin = isBrowser
    ? process.env.NEXT_PUBLIC_API_URL
    : process.env.SERVER_API_URL || process.env.NEXT_PUBLIC_API_URL;
  const runtimeOrigin = isBrowser
    ? `${window.location.protocol}//${window.location.hostname}:5050`
    : "http://pahuna-backend:5050";
  const apiOrigin = configuredOrigin || runtimeOrigin;

  return apiOrigin.endsWith("/api/v1")
    ? apiOrigin
    : `${apiOrigin.replace(/\/$/, "")}/api/v1`;
}

export function resolveApiAssetUrl(value?: string) {
  const path = value?.trim();
  if (!path || !path.startsWith("/uploads/")) return path;
  return `${getApiBaseUrl().replace(/\/api\/v1$/, "")}${path}`;
}

// Shared response shape mirrors the Express ApiResponseHelper used by the backend.
export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T | null;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    summary?: Record<string, number>;
  };
};

type ApiRequestOptions = {
  method: "GET" | "POST" | "PATCH" | "DELETE";
  body?: Record<string, unknown> | FormData;
  auth?: boolean;
};

async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions,
): Promise<ApiResponse<T>> {
  const headers = new Headers();
  let token: string | null = null;

  if (options.auth) {
    if (typeof window !== "undefined") {
      token = getCookie("auth_token");
    } else {
      const { cookies } = await import("next/headers");
      token = (await cookies()).get("auth_token")?.value ?? null;
    }
  }
  const isFormData = options.body instanceof FormData;

  if (!isFormData) {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const requestBody: BodyInit | undefined = options.body instanceof FormData
    ? options.body
    : options.body
      ? JSON.stringify(options.body)
      : undefined;

  const apiBaseUrl = getApiBaseUrl();
  let response: Response;

  try {
    // All auth requests pass through this helper so base URL and error handling stay consistent.
    response = await fetch(`${apiBaseUrl}${path}`, {
      method: options.method,
      headers,
      body: requestBody,
    });
  } catch {
    if (typeof window === "undefined") console.error(`No answer from the API at ${apiBaseUrl}`);
    throw new Error("We cannot reach Pahuna right now. Check your internet connection and try again in a moment.");
  }

  const data = (await response.json()) as ApiResponse<T>;

  if (!response.ok || !data.success) {
    throw Object.assign(new Error(data.message || "That did not work. Please try again."), { status: response.status });
  }

  return data;
}

export function apiGet<T>(path: string, auth = false) {
  return apiRequest<T>(path, { method: "GET", auth });
}

export function apiPost<T>(
  path: string,
  body: Record<string, unknown> | FormData,
  auth = false,
) {
  return apiRequest<T>(path, { method: "POST", body, auth });
}

export function apiPatch<T>(
  path: string,
  body: Record<string, unknown> | FormData,
  auth = false,
) {
  return apiRequest<T>(path, { method: "PATCH", body, auth });
}

export function apiDelete<T>(path: string, auth = false) {
  return apiRequest<T>(path, { method: "DELETE", auth });
}
