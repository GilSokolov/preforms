/**
 * A small, sandboxed expression language for `OutputField.calculation` and icon
 * `visible` / `expressions`.
 *
 * Form definitions can come from a server, a user or a model, so these strings are
 * untrusted. They are parsed into an AST and interpreted here. Nothing is ever
 * compiled to host code, so there is no way to name `window`, `fetch`, `Function`
 * or the prototype chain.
 *
 * Supported: number/string/boolean/null/undefined literals, array literals,
 * `+ - * / % **`, comparisons, `== != === !==`, `&& || ??`, `! - + typeof`,
 * `a ? b : c`, property access (`a.b`, `a[0]`, `a?.b`), calls to an allowlist of
 * methods and globals, and arrow functions (`(s, i) => s + i`).
 * Assignment (`=`, `+=`, `++`, ...) is off unless `allowAssignment` is set.
 *
 * Not supported: template literals, object literals, spread, `new`, `delete`,
 * `this`, regular expressions, statements, and named functions.
 */

/**
 * @example
 * ```ts
 * import { ExpressionError } from "@preforms/angular/core";
 *
 * try {
 *   throw new ExpressionError("Unexpected token");
 * } catch (error) {
 *   if (error instanceof ExpressionError) console.warn("Bad expression in a form definition:", error.message);
 * }
 * ```
 */
export class ExpressionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ExpressionError";
  }
}

export interface ExpressionOptions {
  /** Allow `=`, `+=`, `-=`, `*=`, `/=`, `++` and `--` on properties. Default false. */
  allowAssignment?: boolean;
}

const MAX_LENGTH = 2000;
const MAX_DEPTH = 50;
const MAX_STEPS = 20_000;
const MAX_STRING = 100_000;

/** Property names that are never readable or writable. */
const BLOCKED_KEYS = new Set(["__proto__", "constructor", "prototype"]);

// ---------------------------------------------------------------------------
// Allowlists
// ---------------------------------------------------------------------------

const STRING_METHODS = new Set([
  "at", "charAt", "endsWith", "includes", "indexOf", "localeCompare", "replace",
  "replaceAll", "slice", "split", "startsWith", "substring", "toLowerCase",
  "toString", "toUpperCase", "trim", "trimEnd", "trimStart",
]);

const NUMBER_METHODS = new Set([
  "toFixed", "toLocaleString", "toPrecision", "toString",
]);

const BOOLEAN_METHODS = new Set(["toString"]);

// Non-mutating only: no push, sort, splice, concat (concat can double memory in a loop).
const ARRAY_METHODS = new Set([
  "at", "every", "filter", "find", "findIndex", "includes", "indexOf", "join",
  "map", "reduce", "reduceRight", "slice", "some",
]);

/** Functions an expression is allowed to call, beyond methods on primitives/arrays. */
const trusted = new WeakSet<object>();

function trust<T extends object>(value: T): T {
  trusted.add(value);
  return value;
}

const MATH_FNS = [
  "abs", "ceil", "floor", "max", "min", "pow", "round", "sign", "sqrt", "trunc",
] as const;

const MATH: Record<string, unknown> = Object.create(null);
for (const name of MATH_FNS) MATH[name] = trust(Math[name] as object);
MATH["PI"] = Math.PI;
MATH["E"] = Math.E;

const NUMBER = trust(
  Object.assign((v?: unknown) => Number(v), {
    isFinite: trust(Number.isFinite),
    isInteger: trust(Number.isInteger),
    isNaN: trust(Number.isNaN),
  }),
);

const GLOBALS: Record<string, unknown> = Object.assign(Object.create(null), {
  Math: Object.freeze(MATH),
  Number: NUMBER,
  String: trust((v?: unknown) => String(v)),
  Boolean: trust((v?: unknown) => Boolean(v)),
  parseInt: trust((s: unknown, r?: number) => parseInt(String(s), r)),
  parseFloat: trust((s: unknown) => parseFloat(String(s))),
  isNaN: trust((v: unknown) => Number.isNaN(Number(v))),
  Array: Object.freeze({ isArray: trust(Array.isArray) }),
  NaN,
  Infinity,
});

// ---------------------------------------------------------------------------
// Tokenizer
// ---------------------------------------------------------------------------

type Token =
  | { type: "num"; value: number }
  | { type: "str"; value: string }
  | { type: "id"; value: string }
  | { type: "op"; value: string }
  | { type: "eof" };

const OPERATORS = [
  "===", "!==", "**", "=>", "==", "!=", "<=", ">=", "&&", "||", "??", "?.",
  "++", "--", "+=", "-=", "*=", "/=",
  "+", "-", "*", "/", "%", "<", ">", "!", "?", ":", ".", ",", "(", ")", "[", "]", "=",
];

const ESCAPES: Record<string, string> = { n: "\n", t: "\t", r: "\r", b: "\b", f: "\f" };

function tokenize(src: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < src.length) {
    const ch = src[i];

    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if (/[0-9]/.test(ch) || (ch === "." && /[0-9]/.test(src[i + 1] ?? ""))) {
      const m = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(src.slice(i))!;
      tokens.push({ type: "num", value: Number(m[0]) });
      i += m[0].length;
      continue;
    }

    if (ch === '"' || ch === "'") {
      let out = "";
      let j = i + 1;
      for (;;) {
        if (j >= src.length) throw new ExpressionError("Unterminated string");
        const c = src[j];
        if (c === ch) break;
        if (c === "\\") {
          j++;
          if (j >= src.length) throw new ExpressionError("Unterminated string");
          out += ESCAPES[src[j]] ?? src[j];
        } else {
          out += c;
        }
        j++;
      }
      tokens.push({ type: "str", value: out });
      i = j + 1;
      continue;
    }

    if (/[A-Za-z_$]/.test(ch)) {
      const m = /^[A-Za-z_$][\w$]*/.exec(src.slice(i))!;
      tokens.push({ type: "id", value: m[0] });
      i += m[0].length;
      continue;
    }

    const op = OPERATORS.find((o) => src.startsWith(o, i));
    // `a?.5:1` is a ternary, not optional chaining
    if (op && !(op === "?." && /[0-9]/.test(src[i + 2] ?? ""))) {
      tokens.push({ type: "op", value: op });
      i += op.length;
      continue;
    }
    if (ch === "?") {
      tokens.push({ type: "op", value: "?" });
      i++;
      continue;
    }

    throw new ExpressionError(`Unexpected character '${ch}' at position ${i}`);
  }

  tokens.push({ type: "eof" });
  return tokens;
}

// ---------------------------------------------------------------------------
// Parser
// ---------------------------------------------------------------------------

type Node =
  | { t: "lit"; v: unknown }
  | { t: "id"; name: string }
  | { t: "arr"; items: Node[] }
  | { t: "member"; obj: Node; key: Node; optional: boolean }
  | { t: "call"; callee: Node; args: Node[]; optional: boolean }
  | { t: "chain"; e: Node }
  | { t: "unary"; op: string; arg: Node }
  | { t: "bin"; op: string; l: Node; r: Node }
  | { t: "cond"; test: Node; a: Node; b: Node }
  | { t: "assign"; op: string; target: Node; value: Node }
  | { t: "update"; op: "++" | "--"; prefix: boolean; target: Node }
  | { t: "arrow"; params: string[]; body: Node };

const PRECEDENCE: Record<string, number> = {
  "??": 1, "||": 2, "&&": 3,
  "==": 4, "!=": 4, "===": 4, "!==": 4,
  "<": 5, ">": 5, "<=": 5, ">=": 5,
  "+": 6, "-": 6, "*": 7, "/": 7, "%": 7, "**": 8,
};

const ASSIGN_OPS = new Set(["=", "+=", "-=", "*=", "/="]);

class Parser {
  private pos = 0;
  private depth = 0;

  constructor(private readonly tokens: Token[]) {}

  parse(): Node {
    const node = this.assign();
    if (this.peek().type !== "eof") {
      throw new ExpressionError(`Unexpected token ${describe(this.peek())}`);
    }
    return node;
  }

  private peek(offset = 0): Token {
    return this.tokens[Math.min(this.pos + offset, this.tokens.length - 1)];
  }

  private isOp(value: string, offset = 0): boolean {
    const t = this.peek(offset);
    return t.type === "op" && t.value === value;
  }

  private eat(value: string): boolean {
    if (!this.isOp(value)) return false;
    this.pos++;
    return true;
  }

  private expect(value: string): void {
    if (!this.eat(value)) {
      throw new ExpressionError(
        `Expected '${value}' but found ${describe(this.peek())}`,
      );
    }
  }

  private nested<T>(fn: () => T): T {
    if (++this.depth > MAX_DEPTH) {
      throw new ExpressionError("Expression is nested too deeply");
    }
    try {
      return fn();
    } finally {
      this.depth--;
    }
  }

  /** Is the token at `pos` the start of `(a, b) =>` or `a =>`? */
  private arrowParams(): string[] | null {
    const t = this.peek();
    if (t.type === "id" && this.isOp("=>", 1)) return [t.value];
    if (!this.isOp("(")) return null;

    const params: string[] = [];
    let i = 1;
    for (;;) {
      const p = this.peek(i);
      if (p.type === "op" && p.value === ")") break;
      if (p.type !== "id") return null;
      params.push(p.value);
      i++;
      if (this.isOp(",", i)) i++;
      else if (!this.isOp(")", i)) return null;
    }
    return this.isOp("=>", i + 1) ? params : null;
  }

  private assign(): Node {
    return this.nested(() => {
      const params = this.arrowParams();
      if (params) {
        // skip `( ... ) =>` or `a =>`
        while (!this.isOp("=>")) this.pos++;
        this.pos++;
        return { t: "arrow", params, body: this.assign() };
      }

      const left = this.ternary();
      const t = this.peek();
      if (t.type === "op" && ASSIGN_OPS.has(t.value)) {
        this.pos++;
        return { t: "assign", op: t.value, target: left, value: this.assign() };
      }
      return left;
    });
  }

  private ternary(): Node {
    const test = this.binary(0);
    if (!this.eat("?")) return test;
    const a = this.assign();
    this.expect(":");
    const b = this.assign();
    return { t: "cond", test, a, b };
  }

  private binary(minPrec: number): Node {
    let left = this.unary();
    for (;;) {
      const t = this.peek();
      if (t.type !== "op") return left;
      const prec = PRECEDENCE[t.value];
      if (prec === undefined || prec <= minPrec) return left;
      this.pos++;
      // `**` is right-associative
      const right = this.binary(t.value === "**" ? prec - 1 : prec);
      left = { t: "bin", op: t.value, l: left, r: right };
    }
  }

  private unary(): Node {
    return this.nested(() => {
      const t = this.peek();
      if (t.type === "op" && (t.value === "!" || t.value === "-" || t.value === "+")) {
        this.pos++;
        return { t: "unary", op: t.value, arg: this.unary() };
      }
      if (t.type === "id" && t.value === "typeof") {
        this.pos++;
        return { t: "unary", op: "typeof", arg: this.unary() };
      }
      if (t.type === "op" && (t.value === "++" || t.value === "--")) {
        this.pos++;
        return { t: "update", op: t.value, prefix: true, target: this.unary() };
      }
      return this.postfix();
    });
  }

  private postfix(): Node {
    let node = this.primary();
    let optionalChain = false;

    for (;;) {
      if (this.eat(".")) {
        node = { t: "member", obj: node, key: this.propertyName(), optional: false };
      } else if (this.eat("?.")) {
        optionalChain = true;
        if (this.eat("[")) {
          const key = this.assign();
          this.expect("]");
          node = { t: "member", obj: node, key, optional: true };
        } else if (this.eat("(")) {
          node = { t: "call", callee: node, args: this.args(), optional: true };
        } else {
          node = { t: "member", obj: node, key: this.propertyName(), optional: true };
        }
      } else if (this.eat("[")) {
        const key = this.assign();
        this.expect("]");
        node = { t: "member", obj: node, key, optional: false };
      } else if (this.eat("(")) {
        node = { t: "call", callee: node, args: this.args(), optional: false };
      } else if (this.isOp("++") || this.isOp("--")) {
        const op = (this.peek() as { value: "++" | "--" }).value;
        this.pos++;
        node = { t: "update", op, prefix: false, target: node };
      } else {
        break;
      }
    }
    return optionalChain ? { t: "chain", e: node } : node;
  }

  private propertyName(): Node {
    const t = this.peek();
    if (t.type !== "id") {
      throw new ExpressionError(`Expected a property name but found ${describe(t)}`);
    }
    this.pos++;
    return { t: "lit", v: t.value };
  }

  private args(): Node[] {
    const args: Node[] = [];
    if (this.eat(")")) return args;
    do {
      args.push(this.assign());
    } while (this.eat(","));
    this.expect(")");
    return args;
  }

  private primary(): Node {
    const t = this.peek();
    this.pos++;

    switch (t.type) {
      case "num":
      case "str":
        return { t: "lit", v: t.value };
      case "id":
        if (t.value === "true") return { t: "lit", v: true };
        if (t.value === "false") return { t: "lit", v: false };
        if (t.value === "null") return { t: "lit", v: null };
        if (t.value === "undefined") return { t: "lit", v: undefined };
        return { t: "id", name: t.value };
      case "op":
        if (t.value === "(") {
          const e = this.assign();
          this.expect(")");
          return e;
        }
        if (t.value === "[") {
          const items: Node[] = [];
          if (!this.eat("]")) {
            do {
              items.push(this.assign());
            } while (this.eat(","));
            this.expect("]");
          }
          return { t: "arr", items };
        }
    }
    throw new ExpressionError(`Unexpected token ${describe(t)}`);
  }
}

function describe(t: Token): string {
  return t.type === "eof" ? "end of expression" : `'${String((t as any).value)}'`;
}

// ---------------------------------------------------------------------------
// Evaluator
// ---------------------------------------------------------------------------

interface Scope {
  vars: Record<string, unknown>;
  parent: Scope | null;
}

interface Context {
  root: Record<string, unknown>;
  allowAssignment: boolean;
  steps: number;
}

/** Thrown to short-circuit an optional chain (`a?.b.c` with `a` null). */
const SHORT_CIRCUIT = Symbol("short-circuit");

function assertKey(key: unknown): string | number {
  if (typeof key === "number") return key;
  const k = String(key);
  if (BLOCKED_KEYS.has(k)) {
    throw new ExpressionError(`Access to '${k}' is not allowed`);
  }
  return k;
}

function methodsFor(value: unknown): Set<string> | null {
  if (typeof value === "string") return STRING_METHODS;
  if (typeof value === "number") return NUMBER_METHODS;
  if (typeof value === "boolean") return BOOLEAN_METHODS;
  if (Array.isArray(value)) return ARRAY_METHODS;
  return null;
}

function getProperty(obj: unknown, rawKey: unknown): unknown {
  if (obj === null || obj === undefined) {
    throw new ExpressionError(
      `Cannot read '${String(rawKey)}' of ${obj === null ? "null" : "undefined"}`,
    );
  }
  const key = assertKey(rawKey);
  const value = (obj as any)[key];

  if (typeof value === "function") {
    const allowed = trusted.has(value) || methodsFor(obj)?.has(String(key));
    if (!allowed) {
      throw new ExpressionError(`'${String(key)}' is not a function you can use`);
    }
  }
  return value;
}

function lookup(name: string, scope: Scope | null, ctx: Context): unknown {
  for (let s = scope; s; s = s.parent) {
    if (name in s.vars) return s.vars[name];
  }
  if (!BLOCKED_KEYS.has(name) && Object.prototype.hasOwnProperty.call(ctx.root, name)) {
    return ctx.root[name];
  }
  if (name in GLOBALS) return GLOBALS[name];
  throw new ExpressionError(`Unknown name '${name}'`);
}

function binary(op: string, l: any, r: any): unknown {
  switch (op) {
    case "+": {
      const v = l + r;
      if (typeof v === "string" && v.length > MAX_STRING) {
        throw new ExpressionError("String is too long");
      }
      return v;
    }
    case "-": return l - r;
    case "*": return l * r;
    case "/": return l / r;
    case "%": return l % r;
    case "**": return l ** r;
    case "<": return l < r;
    case ">": return l > r;
    case "<=": return l <= r;
    case ">=": return l >= r;
    case "==": return l == r;
    case "!=": return l != r;
    case "===": return l === r;
    case "!==": return l !== r;
  }
  throw new ExpressionError(`Unknown operator '${op}'`);
}

function run(node: Node, scope: Scope | null, ctx: Context): unknown {
  if (++ctx.steps > MAX_STEPS) {
    throw new ExpressionError("Expression is too expensive to evaluate");
  }

  switch (node.t) {
    case "lit":
      return node.v;

    case "id":
      return lookup(node.name, scope, ctx);

    case "arr":
      return node.items.map((n) => run(n, scope, ctx));

    case "chain":
      try {
        return run(node.e, scope, ctx);
      } catch (e) {
        if (e === SHORT_CIRCUIT) return undefined;
        throw e;
      }

    case "member": {
      const obj = run(node.obj, scope, ctx);
      if (node.optional && (obj === null || obj === undefined)) throw SHORT_CIRCUIT;
      return getProperty(obj, run(node.key, scope, ctx));
    }

    case "call": {
      let fn: unknown;
      let self: unknown = undefined;

      if (node.callee.t === "member") {
        self = run(node.callee.obj, scope, ctx);
        if (node.callee.optional && (self === null || self === undefined)) {
          throw SHORT_CIRCUIT;
        }
        fn = getProperty(self, run(node.callee.key, scope, ctx));
      } else {
        fn = run(node.callee, scope, ctx);
      }

      if (node.optional && (fn === null || fn === undefined)) throw SHORT_CIRCUIT;
      if (typeof fn !== "function") throw new ExpressionError("Not a function");
      if (!trusted.has(fn) && !methodsFor(self)) {
        throw new ExpressionError("This function cannot be called");
      }

      const args = node.args.map((a) => run(a, scope, ctx));
      return (fn as Function).apply(self, args);
    }

    case "unary": {
      if (node.op === "typeof" && node.arg.t === "id") {
        try {
          return typeof lookup(node.arg.name, scope, ctx);
        } catch {
          return "undefined";
        }
      }
      const v: any = run(node.arg, scope, ctx);
      switch (node.op) {
        case "!": return !v;
        case "-": return -v;
        case "+": return +v;
        default: return typeof v;
      }
    }

    case "bin": {
      if (node.op === "&&") {
        const l = run(node.l, scope, ctx);
        return l ? run(node.r, scope, ctx) : l;
      }
      if (node.op === "||") {
        const l = run(node.l, scope, ctx);
        return l ? l : run(node.r, scope, ctx);
      }
      if (node.op === "??") {
        const l = run(node.l, scope, ctx);
        return l ?? run(node.r, scope, ctx);
      }
      return binary(node.op, run(node.l, scope, ctx), run(node.r, scope, ctx));
    }

    case "cond":
      return run(node.test, scope, ctx)
        ? run(node.a, scope, ctx)
        : run(node.b, scope, ctx);

    case "arrow": {
      const fn = (...args: unknown[]) => {
        const vars: Record<string, unknown> = Object.create(null);
        node.params.forEach((p, i) => (vars[p] = args[i]));
        return run(node.body, { vars, parent: scope }, ctx);
      };
      return trust(fn);
    }

    case "assign":
    case "update":
      return runWrite(node, scope, ctx);
  }
}

function runWrite(
  node: Extract<Node, { t: "assign" | "update" }>,
  scope: Scope | null,
  ctx: Context,
): unknown {
  if (!ctx.allowAssignment) {
    throw new ExpressionError("Assignment is not allowed in this expression");
  }
  if (node.target.t !== "member") {
    throw new ExpressionError("Only properties can be assigned");
  }

  const obj: any = run(node.target.obj, scope, ctx);
  if (obj === null || typeof obj !== "object") {
    throw new ExpressionError("Cannot assign to a property of a non-object");
  }
  const key = assertKey(run(node.target.key, scope, ctx));

  if (node.t === "update") {
    const old = Number(obj[key]);
    const next = node.op === "++" ? old + 1 : old - 1;
    obj[key] = next;
    return node.prefix ? next : old;
  }

  const rhs = run(node.value, scope, ctx);
  const value = node.op === "=" ? rhs : binary(node.op[0], obj[key], rhs);
  obj[key] = value;
  return value;
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

const CACHE_LIMIT = 500;
const cache = new Map<string, Node>();

function parse(source: string): Node {
  const cached = cache.get(source);
  if (cached) return cached;

  if (source.length > MAX_LENGTH) {
    throw new ExpressionError(`Expression is longer than ${MAX_LENGTH} characters`);
  }
  const ast = new Parser(tokenize(source)).parse();

  if (cache.size >= CACHE_LIMIT) cache.clear();
  cache.set(source, ast);
  return ast;
}

/**
 * Evaluates an untrusted expression against `scope`.
 *
 * Top-level names resolve to own properties of `scope`, then to a small set of
 * globals (`Math`, `Number`, `String`, `Boolean`, `parseInt`, `parseFloat`,
 * `isNaN`, `Array.isArray`). Anything else throws an {@link ExpressionError}.
 *
 * @example
 * evaluateExpression("price * qty", { price: 2, qty: 3 }); // 6
 */
export function evaluateExpression(
  source: string,
  scope: Record<string, unknown>,
  options: ExpressionOptions = {},
): unknown {
  const ctx: Context = {
    root: scope,
    allowAssignment: options.allowAssignment ?? false,
    steps: 0,
  };
  return run(parse(source), null, ctx);
}
