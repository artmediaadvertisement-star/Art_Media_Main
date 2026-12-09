export interface ApiClientConfig {
  baseUrl: string | null;
}

export function getApiConfig(): ApiClientConfig {
  const raw = process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ?? "";
  return {
    baseUrl: raw.length > 0 ? raw.replace(/\/+$/, "") : process.env.NODE_ENV === "development" ? "http://localhost:4000" : null,
  };
}

export async function postJson<TRequest, TResponse>(
  path: string,
  payload: TRequest,
  signal?: AbortSignal
): Promise<TResponse> {
  const { baseUrl } = getApiConfig();
  if (!baseUrl) {
    throw new Error("Online submissions are unavailable. Please email info@artmediaadvt.com.");
  }

  const response = await fetch(`${baseUrl}${path}`, {
    method: "POST",
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal,
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const errBody = (await response.json()) as { message?: string };
      if (errBody?.message) {
        message = errBody.message;
      }
    } catch {
      // Ignore non-JSON error body
    }
    throw new Error(message);
  }

  return (await response.json()) as TResponse;
}
