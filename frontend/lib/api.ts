const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
const TOKEN_KEY = "tuitionease_token";

export type User = {
  id: number;
  fullName: string;
  email: string;
  username: string;
  role: "student" | "tutor" | "admin";
  isStaff: boolean;
  dateJoined: string;
};

export const getToken = () => (typeof window === "undefined" ? null : localStorage.getItem(TOKEN_KEY));
export const setToken = (t: string) => localStorage.setItem(TOKEN_KEY, t);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

/** Error that carries a readable message plus per-field messages from Django. */
export class ApiError extends Error {
  fields: Record<string, string>;
  constructor(message: string, fields: Record<string, string> = {}) {
    super(message);
    this.fields = fields;
  }
}

async function request<T>(path: string, init: RequestInit = {}, auth = false): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (auth) headers.Authorization = `Token ${getToken()}`;

  let res: Response;
  try {
    res = await fetch(`${API}${path}`, { ...init, headers });
  } catch {
    throw new ApiError("Cannot reach the server. Check that the backend is running.");
  }
  if (res.status === 204) return undefined as T;

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (typeof data.detail === "string") throw new ApiError(data.detail);
    const fields: Record<string, string> = {};
    for (const [k, v] of Object.entries(data)) fields[k] = Array.isArray(v) ? String(v[0]) : String(v);
    throw new ApiError("Please fix the highlighted fields.", fields);
  }
  return data as T;
}

type AuthResponse = { token: string; user: User };

export async function login(email: string, password: string) {
  const r = await request<AuthResponse>("/api/auth/login/", { method: "POST", body: JSON.stringify({ email, password }) });
  setToken(r.token);
  return r.user;
}

export async function signup(body: { fullName: string; email: string; role: string; password: string }) {
  const r = await request<AuthResponse>("/api/auth/signup/", { method: "POST", body: JSON.stringify(body) });
  setToken(r.token);
  return r.user;
}

export const fetchMe = () => request<User>("/api/auth/me/", {}, true);

export async function logout() {
  try {
    await request<void>("/api/auth/logout/", { method: "POST" }, true);
  } finally {
    clearToken();
  }
}
