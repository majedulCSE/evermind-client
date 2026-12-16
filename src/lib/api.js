import { authClient } from "./auth-client";

const BASE = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, status, code) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

/* ---- the JWT is issued by Better Auth and cached until shortly before it expires ---- */
let tokenCache = { value: null, exp: 0 };
export const clearToken = () => (tokenCache = { value: null, exp: 0 });

function tokenExpiry(token) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return payload.exp * 1000;
  } catch {
    return Date.now() + 5 * 60 * 1000;
  }
}

async function getToken() {
  if (tokenCache.value && tokenCache.exp - 30_000 > Date.now()) return tokenCache.value;
  const { data, error } = await authClient.token();
  if (error || !data?.token) throw new ApiError("Please log in again", 401);
  tokenCache = { value: data.token, exp: tokenExpiry(data.token) };
  return data.token;
}

/**
 * api("/lessons", { query: { page: 1 } })                      public
 * api("/lessons", { auth: "optional" })                         public, but logged-in people get their own view
 * api("/lessons", { method: "POST", body: {...}, auth: true })  private (JWT in the Authorization header)
 */
export async function api(path, { method = "GET", body, query, auth = false } = {}, retried = false) {
  const qs = new URLSearchParams();
  Object.entries(query || {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") qs.set(k, v);
  });
  const url = `${BASE}${path}${qs.toString() ? `?${qs}` : ""}`;

  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (auth === true) {
    headers.Authorization = `Bearer ${await getToken()}`;
  } else if (auth === "optional") {
    try {
      headers.Authorization = `Bearer ${await getToken()}`;
    } catch {}
  }

  let res;
  try {
    res = await fetch(url, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
  } catch {
    throw new ApiError("Cannot reach the server. Please try again.", 0);
  }

  if (res.status === 401 && auth === true && !retried) {
    clearToken();
    return api(path, { method, body, query, auth }, true);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.message || "Request failed", res.status, data.code);
  return data;
}
