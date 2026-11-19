import { describe, expect, it } from "vitest";
import { FetchPolicyOptions, isFetchAllowed } from "./fetch-policy";

const policy: FetchPolicyOptions = {
  allowedHosts: ["api.example.com", "*.cdn.example.com", "localhost:3000"],
};

const allowed = (url: string, p = policy) => isFetchAllowed(url, p);

// A literal backslash, built from its char code so no editor or shell can collapse it.
const BS = String.fromCharCode(92);

describe("isFetchAllowed", () => {
  it.each([
    "https://api.example.com/users",
    "http://api.example.com:8080/users",
    "https://API.EXAMPLE.COM/users",
    "https://a.cdn.example.com/x",
    "https://a.b.cdn.example.com/x",
    "http://localhost:3000/api",
  ])("allows %s", (url) => expect(allowed(url)).toBe(true));

  it.each([
    "https://evil.com/",
    "https://example.com/", // the parent of a wildcard is not matched
    "https://cdn.example.com/", // `*.cdn.example.com` needs a subdomain
    "https://notapi.example.com/",
    "https://api.example.com.evil.com/",
    "https://evilapi.example.com/",
    "https://evilcdn.example.com/",
    "http://localhost:4000/api", // wrong port
    "http://localhost/api", // no port
  ])("blocks %s", (url) => expect(allowed(url)).toBe(false));

  describe("tricks that put another host behind an allowed-looking URL", () => {
    it.each([
      ["userinfo", "https://api.example.com@evil.com/"],
      ["userinfo with password", "https://api.example.com:pw@evil.com/"],
      ["scheme-relative", "//evil.com/x"],
      ["backslashes", `/${BS}evil.com/x`],
      ["mixed slashes", `/${BS}/evil.com/x`],
      ["backslash scheme", `https:${BS}${BS}evil.com/x`],
      ["tab inside the slashes", "/\t/evil.com/x"],
      ["newline inside the slashes", "/\n/evil.com/x"],
      ["leading space", "  //evil.com/x"],
      ["fragment", "https://evil.com#api.example.com"],
      ["query", "https://evil.com/?api.example.com"],
      ["encoded dot", "https://evil%2ecom/"],
      ["trailing dot", "https://evil.com./"],
    ])("%s", (_name, url) => expect(allowed(url)).toBe(false));

    it("still allows the real host behind userinfo", () => {
      expect(allowed("https://user:pw@api.example.com/x")).toBe(true);
    });
  });

  describe("schemes", () => {
    it.each([
      "javascript:alert(1)",
      "data:text/plain,hi",
      "file:///etc/passwd",
      "ftp://api.example.com/x",
      "blob:https://api.example.com/uuid",
      "ws://api.example.com/x",
    ])("blocks %s", (url) => expect(allowed(url)).toBe(false));
  });

  describe("relative URLs", () => {
    it.each(["/api/items", "api/items", "./items?x=1", "../items", "?q=1", ""])(
      "allowed by default: %j",
      (url) => expect(allowed(url)).toBe(true),
    );

    it("blocked with allowRelative: false", () => {
      const strict = { ...policy, allowRelative: false };

      expect(allowed("/api/items", strict)).toBe(false);
      expect(allowed("https://api.example.com/x", strict)).toBe(true);
    });

    it("a relative-looking URL cannot imitate the internal base host", () => {
      expect(allowed("http://relative-a.invalid/x", { allowedHosts: [] })).toBe(false);
      expect(allowed("//relative-b.invalid/x", { allowedHosts: [] })).toBe(false);
    });
  });

  it("an empty allowlist blocks every absolute URL", () => {
    expect(allowed("https://api.example.com/", { allowedHosts: [] })).toBe(false);
  });

  it("ignores blank patterns", () => {
    expect(allowed("https://evil.com/", { allowedHosts: ["", "  "] })).toBe(false);
  });

  it("does not throw on garbage", () => {
    expect(allowed("http://[::1")).toBe(false);
    expect(allowed("http://")).toBe(false);
  });

  describe("websocket schemes (opt in per call)", () => {
    const ws = ["ws:", "wss:", "http:", "https:"];
    const allowedWs = (url: string, p = policy) => isFetchAllowed(url, p, ws);

    it.each([
      "wss://api.example.com/socket",
      "ws://api.example.com:8080/socket",
      "wss://a.cdn.example.com/socket",
      "https://api.example.com/socket",
      "/socket", // relative: stays on the page's origin
    ])("allows %s", (url) => expect(allowedWs(url)).toBe(true));

    it.each([
      "wss://evil.com/socket",
      "ws://api.example.com.evil.com/socket",
      "wss://api.example.com@evil.com/socket",
      "//evil.com/socket",
      "javascript:alert(1)",
      "file:///etc/passwd",
      "ftp://api.example.com/x",
    ])("still blocks %s", (url) => expect(allowedWs(url)).toBe(false));

    it("is blocked by default: ws is not a fetch scheme", () => {
      expect(isFetchAllowed("wss://api.example.com/socket", policy)).toBe(false);
      expect(isFetchAllowed("ws://api.example.com/socket", policy)).toBe(false);
    });

    it("respects allowRelative: false", () => {
      expect(allowedWs("/socket", { ...policy, allowRelative: false })).toBe(false);
    });
  });
});
