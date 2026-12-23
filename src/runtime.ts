/**
 * What the generated client (`index.ts`) is built on: one request, sent
 * again when it failed on the way, with the API's errors as a typed
 * exception; a walk over every page of a list; and the check of a webhook's
 * signature. It uses only what every modern
 * JavaScript runtime has (`fetch`, Web Crypto), so the SDK has no
 * dependencies.
 */
export type WonkkaOptions = {
  /** A key from Settings → API: `wk_live_...`, or `wk_test_...` for the sandbox. */
  apiKey: string;
  /** Where the API answers. Defaults to Wonkka's own. */
  baseUrl?: string;
  /** A `fetch` of your own, for a runtime without one or for tests. */
  fetch?: typeof fetch;
  /** Seconds to wait for each answer before giving up on it. Defaults to 30. */
  timeout?: number;
  /**
   * How many times a request that failed on the way or on Wonkka's side is
   * sent again. Defaults to 2; 0 never retries.
   */
  maxRetries?: number;
};

export const VERSION = "1.5.1";

/** The statuses that say "send it again": nothing was wrong with the request. */
const RETRYABLE = new Set([408, 429, 500, 502, 503, 504]);
/** The longest the client waits because the API asked it to, in seconds. */
const LONGEST_WAIT = 60;

/** The request never got an answer: the network failed, or it took too long. */
export class WonkkaConnectionError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = "WonkkaConnectionError";
  }
}

function sleep(seconds: number): Promise<void> {
  return new Promise((done) => setTimeout(done, seconds * 1000));
}

/** Seconds before retry number `attempt`: what the API asked, or a growing wait. */
function waitBefore(attempt: number, retryAfter: string | null): number {
  const asked = Number(retryAfter);
  if (retryAfter !== null && Number.isFinite(asked) && asked >= 0)
    return Math.min(asked, LONGEST_WAIT);
  const ceiling = Math.min(0.5 * 2 ** (attempt - 1), 8);
  return ceiling * (0.5 + Math.random() / 2);
}

/** A request the API refused. Branch on `code`, never on the message. */
export class WonkkaError extends Error {
  constructor(
    readonly code: string,
    message: string,
    readonly status: number,
    readonly requestId: string | null,
    readonly issues: readonly { path: string; message: string }[],
  ) {
    super(message);
    this.name = "WonkkaError";
  }
}

type Query = Record<string, string | number | boolean | undefined>;

/** The hosts http is allowed towards: the machine itself. */
const LOCAL_HOSTS = new Set([
  "localhost",
  "127.0.0.1",
  "[::1]",
  "host.docker.internal",
]);

/**
 * An id as one segment of a path. `.` and `..` are refused: a URL reads them
 * as "this folder" and "the one above", however they are encoded, so the
 * request would reach another endpoint.
 */
export function pathId(id: string): string {
  if (id === "." || id === "..") throw new TypeError(`"${id}" is not an id.`);
  return encodeURIComponent(id);
}

export class WonkkaClient {
  readonly #apiKey: string;
  readonly #baseUrl: string;
  readonly #fetch: typeof fetch;
  readonly #timeout: number;
  readonly #maxRetries: number;

  constructor(options: WonkkaOptions) {
    this.#apiKey = options.apiKey;
    this.#baseUrl = (options.baseUrl ?? "https://api.wonkka.app/v1").replace(
      /\/$/,
      "",
    );
    const { protocol, hostname } = new URL(this.#baseUrl);
    const local = protocol === "http:" && LOCAL_HOSTS.has(hostname);
    // Anything else would carry the key in the clear.
    if (protocol !== "https:" && !local)
      throw new TypeError(
        "The base URL must use https (http is only for a local address).",
      );
    this.#fetch = options.fetch ?? globalThis.fetch.bind(globalThis);
    this.#timeout = options.timeout ?? 30;
    this.#maxRetries = options.maxRetries ?? 2;
  }

  async request<Response>(
    method: string,
    path: string,
    options: { query?: Query; body?: unknown } = {},
  ): Promise<Response> {
    const url = new URL(`${this.#baseUrl}${path}`);
    for (const [name, value] of Object.entries(options.query ?? {})) {
      if (value !== undefined) url.searchParams.set(name, String(value));
    }
    const headers: Record<string, string> = {
      Authorization: `Bearer ${this.#apiKey}`,
      "User-Agent": `wonkka-node/${VERSION}`,
    };
    if (options.body !== undefined)
      headers["Content-Type"] = "application/json";
    // One key for every attempt of this call: a write that was applied but
    // whose answer was lost is answered again, never applied twice.
    if (method !== "GET") headers["Idempotency-Key"] = crypto.randomUUID();
    const body =
      options.body === undefined ? undefined : JSON.stringify(options.body);

    for (let attempt = 0; ; attempt++) {
      let response: globalThis.Response;
      let text: string;
      try {
        response = await this.#fetch(url, {
          method,
          headers,
          body,
          signal: AbortSignal.timeout(this.#timeout * 1000),
        });
        // Read here: an answer cut or timed out halfway is no answer either.
        text = await response.text();
      } catch (cause) {
        if (attempt < this.#maxRetries) {
          await sleep(waitBefore(attempt + 1, null));
          continue;
        }
        throw new WonkkaConnectionError(
          "The request to Wonkka got no answer.",
          { cause },
        );
      }
      let answer: unknown;
      try {
        answer = text ? JSON.parse(text) : null;
      } catch {
        answer = null;
      }
      if (response.ok) return answer as Response;
      const error = (answer ?? {}) as {
        code?: string;
        message?: string;
        request_id?: string;
        issues?: { path: string; message: string }[];
      };
      const again =
        RETRYABLE.has(response.status) ||
        error.code === "idempotency.in_progress";
      if (again && attempt < this.#maxRetries) {
        await sleep(
          waitBefore(attempt + 1, response.headers.get("retry-after")),
        );
        continue;
      }
      throw new WonkkaError(
        error.code ?? "server.error",
        error.message ?? `The request failed with status ${response.status}.`,
        response.status,
        error.request_id ?? response.headers.get("x-request-id"),
        error.issues ?? [],
      );
    }
  }
}

/**
 * Every item of a list, page after page:
 * `for await (const product of paginate(wonkka.products.list, { limit: 100 }))`.
 */
export async function* paginate<Item, ListQuery extends { cursor?: string }>(
  list: (
    query?: ListQuery,
  ) => Promise<{ data: Item[]; next_cursor: string | null }>,
  // The query takes its shape from the method, so its fields are checked.
  query: NoInfer<ListQuery>,
): AsyncGenerator<Item> {
  let cursor = query.cursor;
  while (true) {
    const page = await list({ ...query, cursor });
    yield* page.data;
    // The events feed keeps its cursor on an empty page: nothing is left.
    if (!page.next_cursor || page.data.length === 0) return;
    cursor = page.next_cursor;
  }
}

function fromBase64(text: string): Uint8Array<ArrayBuffer> {
  const binary = atob(text);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index++)
    bytes[index] = binary.charCodeAt(index);
  return bytes;
}

/**
 * The event of a webhook, once its signature is checked: throws when the
 * request does not come from Wonkka, was altered, or is older than
 * `toleranceSeconds`. `body` is the raw request body, before any parsing.
 */
export async function verifyWebhook<Event = unknown>(
  body: string,
  headers: Headers | Record<string, string | undefined>,
  secret: string,
  toleranceSeconds = 300,
): Promise<Event> {
  const header = (name: string) =>
    headers instanceof Headers ? headers.get(name) : headers[name];
  const id = header("webhook-id");
  const timestamp = header("webhook-timestamp");
  const signatures = header("webhook-signature");
  if (!id || !timestamp || !signatures)
    throw new Error("The webhook is missing its signature headers.");
  // Only digits: anything else would be a `NaN` no comparison refuses.
  if (
    !/^\d+$/.test(timestamp) ||
    Math.abs(Date.now() / 1000 - Number(timestamp)) > toleranceSeconds
  )
    throw new Error("The webhook is too old.");
  const secretBytes = fromBase64(secret.replace(/^whsec_/, ""));
  // An empty key would accept a signature anyone can compute.
  if (secretBytes.length === 0) throw new Error("The webhook secret is empty.");
  const key = await crypto.subtle.importKey(
    "raw",
    secretBytes,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"],
  );
  const signed = new TextEncoder().encode(`${id}.${timestamp}.${body}`);
  for (const signature of signatures.split(" ")) {
    const [version, value] = signature.split(",");
    if (version !== "v1" || !value) continue;
    let sent: Uint8Array<ArrayBuffer>;
    try {
      sent = fromBase64(value);
    } catch {
      continue;
    }
    // `verify` compares in constant time.
    if (await crypto.subtle.verify("HMAC", key, sent, signed))
      return JSON.parse(body) as Event;
  }
  throw new Error("The webhook's signature does not match.");
}
