import { describe, expect, it } from "vitest";
import { normalizeForm } from "./normalize-form";
import { validateForm } from "./validate-form";

// Malformed input must never crash `normalizeForm` or `validateForm`, and must never pollute
// `Object.prototype`. A server or a model can send anything, so both functions take `unknown`.
// The generator is seeded (mulberry32): a failure names its seed and reproduces exactly.

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const KEYS = [
  "component",
  "kind",
  "key",
  "id",
  "name",
  "label",
  "options",
  "fields",
  "triggers",
  "on",
  "do",
  "target",
  "source",
  "fetchUrl",
  "url",
  "condition",
  "hidden",
  "disabled",
  "value",
  "type",
  "className",
  "autocomplete",
  "__proto__",
  "constructor",
  "prototype",
  "toString",
  "hasOwnProperty",
];
const COMPONENTS = [
  "input",
  "select",
  "group",
  "array",
  "checkbox-group",
  "button",
  "wrapper",
  "fieldset",
  "form-title",
  "title",
  "nope",
  "__proto__",
  "constructor",
  "",
  "toString",
];

function generate(seed: number) {
  const rand = rng(seed);
  const pick = <T>(list: readonly T[]) =>
    list[Math.floor(rand() * list.length)]!;

  const scalar = (): unknown =>
    pick<unknown>([
      null,
      undefined,
      true,
      false,
      0,
      -1,
      1.5,
      NaN,
      Infinity,
      "",
      "x",
      "{a.b}",
      "{__proto__}",
      "{constructor}",
      "$value",
      "red",
      () => 1,
      Symbol("s"),
      10n,
      new Date(0),
      /re/,
      pick(COMPONENTS),
      pick(KEYS),
    ]);

  const value = (depth: number): unknown => {
    const r = rand();
    if (depth <= 0 || r < 0.35) return scalar();
    if (r < 0.65) return node(depth - 1);
    return Array.from({ length: Math.floor(rand() * 5) }, () =>
      value(depth - 1),
    );
  };

  const node = (depth: number): Record<string, unknown> => {
    const out: Record<string, unknown> = {};
    for (let i = Math.floor(rand() * 7); i > 0; i--) {
      const key = pick(KEYS);
      const v =
        key === "component" && rand() < 0.6 ? pick(COMPONENTS) : value(depth);
      // `out["__proto__"] = x` would set the prototype; define it as an own key, as JSON.parse does.
      Object.defineProperty(out, key, {
        value: v,
        enumerable: true,
        writable: true,
        configurable: true,
      });
    }
    return out;
  };

  const top = rand();
  if (top < 0.6)
    return Array.from({ length: Math.floor(rand() * 6) }, () => node(4));
  if (top < 0.8)
    return {
      fields: Array.from({ length: Math.floor(rand() * 6) }, () => node(4)),
    };
  return value(5);
}

const SEEDS = Array.from({ length: 1500 }, (_, i) => i + 1);

/** A property that `Object.prototype` and the common built-ins must not have gained. */
function polluted(): string | undefined {
  const probe = {} as Record<string, unknown>;
  for (const key of [
    "label",
    "id",
    "name",
    "kind",
    "component",
    "options",
    "fields",
    "polluted",
  ]) {
    if (key in probe) return key;
  }
  return Object.keys(Object.prototype).length > 0
    ? Object.keys(Object.prototype)[0]
    : undefined;
}

describe("fuzz: malformed input", () => {
  it.each(SEEDS)(
    "seed %i: neither function throws, nothing is polluted",
    (seed) => {
      const form = generate(seed);
      for (const json of [false, true]) {
        expect(
          () => validateForm(form, { json }),
          `validateForm seed ${seed}`,
        ).not.toThrow();
      }
      const run = () => normalizeForm(form);
      expect(run, `normalizeForm seed ${seed}`).not.toThrow();
      // Whatever normalizeForm returns, validating it must not throw either.
      expect(
        () => validateForm(run()),
        `validateForm(normalizeForm) seed ${seed}`,
      ).not.toThrow();
      expect(polluted()).toBeUndefined();
    },
  );

  it("does not modify its input", () => {
    for (const seed of SEEDS.slice(0, 300)) {
      const form = generate(seed);
      let before: string;
      try {
        before = JSON.stringify(form);
      } catch {
        continue; // BigInt and the like: not JSON, nothing to compare
      }
      normalizeForm(form);
      validateForm(form);
      expect(JSON.stringify(form), `seed ${seed}`).toBe(before);
    }
  });

  it("returns issues with a path, code and message", () => {
    for (const seed of SEEDS.slice(0, 300)) {
      for (const issue of validateForm(generate(seed))) {
        expect(typeof issue.path, `seed ${seed}`).toBe("string");
        expect(typeof issue.code).toBe("string");
        expect(typeof issue.message).toBe("string");
        expect(["error", "warning"]).toContain(issue.severity);
      }
    }
  });
});

describe("fuzz: prototype pollution keys in parsed JSON", () => {
  const payloads = [
    `[{"component":"input","key":"a","__proto__":{"polluted":"yes"}}]`,
    `[{"component":"input","key":"a","options":[{"__proto__":{"polluted":"yes"},"value":1}]}]`,
    `{"fields":[{"component":"group","key":"g","fields":[{"__proto__":{"polluted":"yes"},"component":"input","key":"b"}]}]}`,
    `[{"component":"input","key":"a","triggers":[{"on":"change","do":"fetch","target":"__proto__","fetchUrl":"/x/{__proto__}/{constructor.prototype}"}]}]`,
    `[{"constructor":{"prototype":{"polluted":"yes"}},"component":"input","key":"a"}]`,
    `[{"component":"checkbox-group","key":"c","options":[{"value":"__proto__"},"constructor"]}]`,
  ];

  it.each(payloads)("%s", (text) => {
    const form = JSON.parse(text);
    expect(() => validateForm(form, { json: true })).not.toThrow();
    const out = normalizeForm(form);
    expect(() => validateForm(out, { json: true })).not.toThrow();
    expect(({} as Record<string, unknown>)["polluted"]).toBeUndefined();
    expect(
      Object.prototype.hasOwnProperty.call(Object.prototype, "polluted"),
    ).toBe(false);
  });
});

describe("fuzz: size and shape", () => {
  it("handles a very large field list", () => {
    const fields = Array.from({ length: 20000 }, (_, i) => ({
      component: "input",
      key: `k${i}`,
    }));
    expect(normalizeForm(fields)).toHaveLength(20000);
    expect(() => validateForm(normalizeForm(fields))).not.toThrow();
  });

  it("handles a very large option list", () => {
    const options = Array.from({ length: 50000 }, (_, i) => `o${i}`);
    const [select] = normalizeForm([
      { component: "select", key: "s", options },
    ]) as { options: unknown[] }[];
    expect(select!.options).toHaveLength(50000);
  });

  it("handles deep nesting", () => {
    let node: Record<string, unknown> = { component: "input", key: "leaf" };
    for (let i = 0; i < 400; i++)
      node = { component: "group", key: `g${i}`, fields: [node] };
    expect(() => validateForm([node])).not.toThrow();
    expect(() => normalizeForm([node])).not.toThrow();
  });

  // A cyclic object overflows the stack in both functions. It cannot come from JSON, so it is
  // not a case here; a form built in code has no reason to contain itself.

  it.each([
    null,
    undefined,
    0,
    "text",
    true,
    [],
    {},
    [null],
    [[]],
    [1, "a", undefined],
  ])("accepts the non-form value %j", (value) => {
    expect(() => normalizeForm(value)).not.toThrow();
    expect(() => validateForm(value)).not.toThrow();
  });
});
