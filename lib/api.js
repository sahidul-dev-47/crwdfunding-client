"use client";

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;
const AUTH_URL = process.env.NEXT_PUBLIC_BETTER_AUTH_URL;

/**
 * The Express backend never sees Better Auth's session cookie (different
 * origin, and it's httpOnly anyway). Instead, on demand, we ask Better
 * Auth — which DOES have the cookie — for a short-lived signed JWT via
 * its `jwt` plugin, then attach that as "Authorization: Bearer <token>"
 * on every request to the backend.
 *
 * The JWT itself is kept in memory only (not localStorage), since the
 * httpOnly session cookie is what actually needs to persist across a
 * reload — and it already does, automatically, because it's a cookie.
 * We just re-derive a fresh JWT whenever we need one.
 */
let cachedToken = null;
let cachedAt = 0;
const TOKEN_TTL_MS = 50 * 60 * 1000; // a bit under the 1h JWT expiry

async function getAccessToken(forceRefresh = false) {
  if (!forceRefresh && cachedToken && Date.now() - cachedAt < TOKEN_TTL_MS) {
    return cachedToken;
  }

  try {
    const res = await fetch(`${AUTH_URL}/api/auth/token`, {
      credentials: "include",
    });
    if (!res.ok) {
      cachedToken = null;
      return null;
    }
    const data = await res.json();
    cachedToken = data.token || null;
    cachedAt = Date.now();
    return cachedToken;
  } catch {
    cachedToken = null;
    return null;
  }
}

function clearTokenCache() {
  cachedToken = null;
  cachedAt = 0;
}

async function apiFetch(path, options = {}) {
  const doFetch = async (token) =>
    fetch(`${SERVER_URL}${path}`, {
      method: options.method || "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });

  let token = await getAccessToken();
  let res = await doFetch(token);

  // Token might have just expired — retry once with a fresh one.
  if (res.status === 401) {
    token = await getAccessToken(true);
    res = await doFetch(token);
  }

  let payload = null;
  try {
    payload = await res.json();
  } catch {
    payload = null;
  }

  if (!res.ok) {
    const message = payload?.message || `Request failed (${res.status})`;
    const error = new Error(message);
    error.status = res.status;
    throw error;
  }

  return payload;
}

export const api = {
  get: (path) => apiFetch(path),
  post: (path, body) => apiFetch(path, { method: "POST", body }),
  patch: (path, body) => apiFetch(path, { method: "PATCH", body }),
  delete: (path) => apiFetch(path, { method: "DELETE" }),
};

export { getAccessToken, clearTokenCache };
