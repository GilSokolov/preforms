// Local lint rules that enforce docs/api-decisions.md. They are local because they read the
// `component` string of `@PreformsElement`, which no stock rule knows about.
import path from "node:path";

const pascal = (s) =>
  s
    .split("-")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join("");

const decorator = (node, name) =>
  node.decorators?.find(
    (d) => d.expression.type === "CallExpression" && d.expression.callee.name === name,
  );

const objectProp = (call, key) => {
  const arg = call.arguments[0];
  if (arg?.type !== "ObjectExpression") return undefined;
  return arg.properties.find((p) => p.type === "Property" && p.key.name === key)?.value;
};

const stringValue = (node) => {
  if (!node) return undefined;
  if (node.type === "Literal" && typeof node.value === "string") return node.value;
  if (node.type === "TemplateLiteral" && node.expressions.length === 0) return node.quasis[0].value.cooked;
  return undefined;
};

/**
 * The component string is the source of truth. The selector, class name and file name of a
 * `@PreformsElement` component all derive from it, so a rename cannot leave them behind.
 *
 *   component "date-range" -> selector `preforms-date-range`, class `DateRangeComponent`,
 *   file `date-range.component.ts`; under `material/` they gain `mat`: `preforms-mat-date-range`,
 *   `MatDateRangeComponent`.
 */
const elementNaming = {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      selector: "Selector must be `{{expected}}` for component \"{{component}}\".",
      className: "Class must be named `{{expected}}` for component \"{{component}}\".",
      fileName: "File must be named `{{expected}}` for component \"{{component}}\".",
    },
  },
  create(context) {
    return {
      ClassDeclaration(node) {
        const element = decorator(node, "PreformsElement");
        if (!element) return;
        const component = stringValue(objectProp(element.expression, "component"));
        if (!component) return;
        const mat = /[\\/]material[\\/]/.test(context.filename);
        const expectedClass = `${mat ? "Mat" : ""}${pascal(component)}Component`;
        const expectedSelector = `preforms-${mat ? "mat-" : ""}${component}`;
        const expectedFile = `${component}.component.ts`;

        if (node.id && node.id.name !== expectedClass) {
          context.report({ node: node.id, messageId: "className", data: { expected: expectedClass, component } });
        }
        const componentDecorator = decorator(node, "Component");
        const selectorNode = componentDecorator && objectProp(componentDecorator.expression, "selector");
        if (selectorNode && stringValue(selectorNode) !== expectedSelector) {
          context.report({ node: selectorNode, messageId: "selector", data: { expected: expectedSelector, component } });
        }
        if (path.basename(context.filename) !== expectedFile) {
          context.report({ node: node.id ?? node, messageId: "fileName", data: { expected: expectedFile, component } });
        }
      },
    };
  },
};

// Classes that belong to Angular, its CDK or Material, not to this library.
const FOREIGN = /^(mat-|mdc-|cdk-|ng-|mat\.|material-)/;
const OWN = "preforms-";

const bare = (name) => name && !name.startsWith(OWN) && !FOREIGN.test(name);

/**
 * A bare class such as `.dialog-title` collides with the host app's CSS, because the library
 * renders into the app's DOM. Every class this library defines or applies starts with `preforms-`.
 * Classes owned by Angular, CDK and Material (`mat-*`, `ng-*`, `cdk-*`) are allowed.
 */
const prefixedCssClasses = {
  meta: {
    type: "problem",
    schema: [],
    messages: { bare: "CSS class `{{name}}` must start with `preforms-` (see docs/api-decisions.md)." },
  },
  create(context) {
    const check = (node, text, regex, group = 1) => {
      for (const m of text.matchAll(regex)) {
        for (const name of m[group].split(/\s+/)) {
          if (name && !/[{}$()]/.test(name) && bare(name)) {
            context.report({ node, messageId: "bare", data: { name } });
          }
        }
      }
    };
    return {
      ClassDeclaration(node) {
        const component = decorator(node, "Component");
        if (!component) return;
        for (const key of ["template", "styles"]) {
          const value = objectProp(component.expression, key);
          const text = stringValue(value);
          if (text === undefined) continue;
          if (key === "template") {
            check(value, text, /\sclass="([^"]*)"/g);
            check(value, text, /\[class\.([\w-]+)\]/g);
          } else {
            check(value, text, /(?<![\w\d.-])\.([a-zA-Z_][\w-]*)/g);
          }
        }
        const host = objectProp(component.expression, "host");
        if (host?.type === "ObjectExpression") {
          for (const p of host.properties) {
            const k = p.key?.value ?? p.key?.name;
            if (k === "class") check(p.value, stringValue(p.value) ?? "", /^(.*)$/g);
            const bound = /^\[class\.([\w-]+)\]$/.exec(k ?? "");
            if (bound && bare(bound[1])) context.report({ node: p, messageId: "bare", data: { name: bound[1] } });
          }
        }
      },
    };
  },
};

export default {
  rules: {
    "element-naming": elementNaming,
    "prefixed-css-classes": prefixedCssClasses,
  },
};
