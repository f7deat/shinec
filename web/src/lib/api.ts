export async function csrfToken(): Promise<string> {
  const response = await fetch("/api/v1/auth/csrf", { cache: "no-store" });
  if (!response.ok) throw new Error("Không thể kết nối tới máy chủ.");
  const data: { token: string } = await response.json();
  return data.token;
}

export async function apiMutation(path: string, method: string, body?: unknown): Promise<Response> {
  const token = await csrfToken();
  const isFormData = body instanceof FormData;
  return fetch(path, {
    method,
    headers: isFormData ? { "X-CSRF-TOKEN": token } : { "Content-Type": "application/json", "X-CSRF-TOKEN": token },
    ...(body === undefined ? {} : { body: isFormData ? body : JSON.stringify(body) }),
  });
}
