import { describe, expect, it, vi } from "vitest";
import { evaluateExpression as ev, ExpressionError } from "./expression";

describe("evaluateExpression: language", () => {
  it.each([
    ["1 + 2 * 3", 7],
    ["(1 + 2) * 3", 9],
    ["2 ** 3 ** 2", 512],
    ["-a + +b", 1],
    ["10 % 4", 2],
    ["a > 1 && b < 5", true],
    ["a === 2 ? 'two' : 'other'", "two"],
    ["null ?? 'd'", "d"],
    ["0 || 'x'", "x"],
    ["!a", false],
    ["typeof a", "number"],
    ["typeof nope", "undefined"],
    ["'it\\'s' + \"ok\"", "it's" + "ok"],
    ["[1, 2, 3].length", 3],
  ])("%s", (src, expected) => {
    expect(ev(src, { a: 2, b: 3 })).toEqual(expected);
  });

  it("reads nested values and array indexes", () => {
    const scope = { items: [{ price: "2", qty: "3" }], user: { name: "Ann" } };

    expect(ev("Number(items[0].price) * Number(items[0].qty)", scope)).toBe(6);
    expect(ev("user.name", scope)).toBe("Ann");
  });

  it("supports optional chaining", () => {
    expect(ev("(account?.bio ?? '').length", { account: undefined })).toBe(0);
    expect(ev("a?.b.c", { a: null })).toBeUndefined();
    expect(ev("a?.[0]", { a: [5] })).toBe(5);
  });

  it("runs the example-app calculations", () => {
    const items = [
      { price: "2.5", qty: "2" },
      { price: "1", qty: "3" },
    ];

    expect(
      ev(
        `
        "$" + items.reduce(
          (sum, i) => sum + (Number(i.price) * Number(i.qty)),
          0
        )`,
        { items },
      ),
    ).toBe("$8");
    expect(
      ev('"$"+(Number(p) * Number(q)).toFixed(2)', { p: "2.5", q: "2" }),
    ).toBe("$5.00");
    expect(
      ev("p1.hit ? Number(p1.defense) - Number(p1.hit) : 0", {
        p1: { hit: 3, defense: 10 },
      }),
    ).toBe(7);
  });

  it("allows Math helpers and array/string methods", () => {
    expect(ev("Math.max(1, 5, 3) + Math.floor(2.7)", {})).toBe(7);
    expect(ev("xs.map(x => x * 2).join('-')", { xs: [1, 2] })).toBe("2-4");
    expect(ev("s.trim().toUpperCase()", { s: " hi " })).toBe("HI");
  });

  it("does not mutate by default, but can when asked", () => {
    const field = { value: 1 };

    expect(() => ev("field.value++", { field })).toThrow(ExpressionError);
    expect(field.value).toBe(1);

    expect(ev("field.value++", { field }, { allowAssignment: true })).toBe(1);
    expect(field.value).toBe(2);
    ev("field.value = null", { field }, { allowAssignment: true });
    expect(field.value).toBeNull();
  });

  it.each(["1 +", "(1", "a b", "`x`", "{}", "a;b", "@", "'open"])(
    "rejects malformed input %s",
    (src) => {
      expect(() => ev(src, { a: 1, b: 2 })).toThrow(ExpressionError);
    },
  );
});

describe("evaluateExpression: sandbox", () => {
  const hostile = [
    "window",
    "globalThis",
    "self",
    "document",
    "process",
    "require('fs')",
    "fetch('//x')",
    "eval('1')",
    "Function('return 1')()",
    "a.constructor",
    "a['constructor']",
    "a.__proto__",
    "a.constructor.constructor('return 1')()",
    "Number.constructor('return 1')()",
    "Math.constructor",
    "(1).constructor",
    "'x'.constructor.constructor('return 1')()",
    "Number.call",
    "Number.prototype",
    "xs.map.call(xs, x => x)",
    "xs.push(1)",
    "xs.sort()",
    "(true ? 'x'.slice : 0)('abc')",
    "this",
    "new Date()",
    "a.toString.constructor",
    "a.hasOwnProperty('a')",
    "a.valueOf()",
  ];

  it.each(hostile)("fails closed: %s", (src) => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    try {
      expect(() => ev(src, { a: {}, xs: [1] })).toThrow(ExpressionError);
      expect(fetchSpy).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("does not let assignment reach the prototype chain", () => {
    const opts = { allowAssignment: true };

    expect(() => ev("o.__proto__.x = 1", { o: {} }, opts)).toThrow(ExpressionError);
    expect(() => ev("o['constructor'].x = 1", { o: {} }, opts)).toThrow(ExpressionError);
    expect(({} as any).x).toBeUndefined();
  });

  it("only sees own properties of the scope", () => {
    expect(() => ev("toString", {})).toThrow(ExpressionError);
    expect(() => ev("hasOwnProperty", {})).toThrow(ExpressionError);
  });

  it("bounds cost", () => {
    expect(() => ev("1 + ".repeat(2000) + "1", {})).toThrow(ExpressionError);
    expect(() => ev("(".repeat(100) + "1" + ")".repeat(100), {})).toThrow(
      /nested too deeply/,
    );

    const big = Array.from({ length: 30_000 }, (_, i) => i);
    expect(() => ev("xs.map(x => x + 1).length", { xs: big })).toThrow(
      /too expensive/,
    );
    expect(() =>
      ev("xs.reduce((s) => s + s, 'abcdefgh')", { xs: Array(40).fill(0) }),
    ).toThrow(/too long/);
  });

  it("caches parsing without sharing state between evaluations", () => {
    expect(ev("a + 1", { a: 1 })).toBe(2);
    expect(ev("a + 1", { a: 10 })).toBe(11);
  });
});
