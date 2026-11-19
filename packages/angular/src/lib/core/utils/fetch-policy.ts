export interface FetchPolicyOptions {
  /**
   * Hosts a form may fetch from, compared to the URL's host name (any port).
   * `"api.example.com"` matches exactly that host. `"*.example.com"` matches any
   * subdomain but not `example.com` itself. Add a port (`"localhost:3000"`) to
   * require that port.
   */
  allowedHosts: string[];
  /** Allow relative URLs such as `/api/items`, which stay on the page's origin. Default true. */
  allowRelative?: boolean;
}

const BASE_A = "http://relative-a.invalid";
const BASE_B = "http://relative-b.invalid";

function hostMatches(pattern: string, url: URL): boolean {
  const p = pattern.trim().toLowerCase();
  if (!p) return false;

  const subject = p.includes(":") ? url.host : url.hostname;

  if (p.startsWith("*.")) {
    const suffix = p.slice(1); // ".example.com"
    return subject.length > suffix.length && subject.endsWith(suffix);
  }
  return subject === p;
}

/** Schemes a request may use. Only websocket triggers add `ws:` and `wss:`. */
export const FETCH_SCHEMES: readonly string[] = ["http:", "https:"];
export const WEBSOCKET_SCHEMES: readonly string[] = ["ws:", "wss:", "http:", "https:"];

/**
 * Decides whether a form may fetch `url`. Only the given `schemes` are allowed, by
 * default `http:` and `https:`; `javascript:`, `data:`, `file:` and the rest never are.
 *
 * Relative and absolute URLs are told apart by parsing against two different base
 * hosts: if the host changes with the base, it came from the base, so the URL is
 * relative. This also classifies `//evil.com`, `/\evil.com` and tab-obfuscated
 * variants the way a browser will, instead of by how they look.
 */
export function isFetchAllowed(
  url: string,
  options: FetchPolicyOptions,
  schemes: readonly string[] = FETCH_SCHEMES,
): boolean {
  let a: URL;
  let b: URL;
  try {
    a = new URL(url, BASE_A);
    b = new URL(url, BASE_B);
  } catch {
    return false;
  }

  if (!schemes.includes(a.protocol)) return false;

  if (a.host !== b.host) return options.allowRelative !== false;

  return options.allowedHosts.some((pattern) => hostMatches(pattern, a));
}
