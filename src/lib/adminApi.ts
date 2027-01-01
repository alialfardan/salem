export const ADMIN_REQUEST_FAILED = 'scco:admin-request-failed';

/**
 * fetch() for admin changes. The UI updates optimistically, so any refusal is
 * announced (detail = HTTP status) for App to correct the screen.
 */
export async function adminFetch(url: string, init: RequestInit): Promise<Response> {
  const res = await fetch(url, init);
  if (!res.ok) {
    window.dispatchEvent(new CustomEvent<number>(ADMIN_REQUEST_FAILED, { detail: res.status }));
  }
  return res;
}
