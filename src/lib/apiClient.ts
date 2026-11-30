const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

type GetTokenFn = () => Promise<string | null>;

async function request<T>(
  path: string,
  getToken: GetTokenFn,
  options: RequestInit = {}
): Promise<T> {
  const token = await getToken();

  if (!token) {
    throw new Error("No active Clerk session token found.");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.error || `Request failed (${response.status})`);
  }

  return response.json() as Promise<T>;
}

export const apiClient = {
  get: <T>(path: string, getToken: GetTokenFn) =>
    request<T>(path, getToken, { method: "GET" }),

  post: <T>(path: string, getToken: GetTokenFn, body?: unknown) =>
    request<T>(path, getToken, {
      method: "POST",
      body: body ? JSON.stringify(body) : undefined,
    }),
};