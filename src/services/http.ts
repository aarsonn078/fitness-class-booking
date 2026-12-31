// A short delay makes loading states visible, like a real network request.
const DELAY_MS = import.meta.env.MODE === "test" ? 0 : 500;

export class ApiError extends Error {
  readonly status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export function delay(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, DELAY_MS));
}

export async function fetchJson<T>(url: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error("Could not reach the server. Check your connection and try again.");
  }
  if (!response.ok) {
    throw new ApiError(`The server responded with an error (${response.status}).`, response.status);
  }
  try {
    return (await response.json()) as T;
  } catch {
    throw new Error("The data could not be read. Please try again later.");
  }
}

export function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}
