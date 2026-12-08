/**
 * ESLint plugin for Preforms forms written in code.
 *
 * Rule `preforms/for-key-exists`: warns when an `OutputField`'s `for` names a key that no
 * field in the same form has, so the output never recalculates. A string with a path
 * (`items[0].price`, `address.city`) is checked by the key it starts with.
 *
 * ```js
 * import preforms from "@preforms/ts/eslint-plugin";
 * export default [{ plugins: { preforms }, rules: { "preforms/for-key-exists": "warn" } }];
 * ```
 */

const isKey = (node) => node?.type === "Property" && !node.computed && (node.key.name === "key" || node.key.value === "key");
const propName = (p) => (p.key.type === "Identifier" ? p.key.name : p.key.value);
const text = (node) => (node?.type === "Literal" && typeof node.value === "string" ? node.value : undefined);

/** The config object of `new Field({...})`, or an object literal that looks like a field. */
function configOf(node) {
  if (node?.type === "NewExpression") return node.arguments.find((a) => a.type === "ObjectExpression");
  if (node?.type === "ObjectExpression" && node.properties.some((p) => p.type === "Property" && ["key", "component"].includes(propName(p)))) return node;
  return undefined;
}

/** Every key and every `for` name in a field list, including the nested `fields` lists. */
function scan(list, keys, refs) {
  for (const element of list.elements) {
    const config = configOf(element);
    if (!config) continue;
    for (const p of config.properties) {
      if (p.type !== "Property" || p.computed) continue;
      const name = propName(p);
      if (isKey(p) && text(p.value) !== undefined) keys.add(text(p.value));
      if (name === "fields" && p.value.type === "ArrayExpression") scan(p.value, keys, refs);
      if (name === "for" && p.value.type === "ArrayExpression") {
        for (const item of p.value.elements) if (text(item) !== undefined) refs.push({ node: item, name: text(item) });
      }
    }
  }
}

/** A `fields: [...]` list belongs to the form or group above it, which scans it. */
const isNested = (node) => node.parent?.type === "Property" && propName(node.parent) === "fields";

export const rules = {
  "for-key-exists": {
    meta: {
      type: "problem",
      docs: { description: "Warn when an OutputField's `for` names a key no field in the form has" },
      schema: [],
      messages: { missing: 'No field in this form has the key "{{name}}", so this output never recalculates.' },
    },
    create(context) {
      return {
        ArrayExpression(node) {
          if (isNested(node)) return;
          const keys = new Set();
          const refs = [];
          scan(node, keys, refs);
          if (keys.size === 0) return; // a fragment: the keys are somewhere this rule cannot see
          for (const ref of refs) {
            const base = ref.name.split(/[.[]/)[0];
            if (!keys.has(base)) context.report({ node: ref.node, messageId: "missing", data: { name: ref.name } });
          }
        },
      };
    },
  },
};

export default { rules };
