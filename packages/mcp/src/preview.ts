/**
 * A static HTML approximation of a form, for an agent (or a person) to look at.
 *
 * This is not the Angular renderer: it draws the common fields as plain HTML, runs no
 * triggers and has no validation, and shows a labelled placeholder for the components it does
 * not draw. It exists so a model can see the shape of the form it wrote without an Angular
 * app. Everything in the form is untrusted, so every value is escaped, links are limited to
 * safe protocols, and the page carries a CSP that forbids scripts.
 */

type Node = Record<string, unknown>;

const isNode = (v: unknown): v is Node => typeof v === "object" && v !== null && !Array.isArray(v);
const text = (v: unknown): string => (typeof v === "string" || typeof v === "number" ? String(v) : "");

/** Escape text for an HTML text node or a double-quoted attribute. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const e = escapeHtml;

/** Only web, mail and relative links; `javascript:` and the like become `#`. */
function safeHref(href: unknown): string {
  const value = text(href).trim();
  if (/^(https?:|mailto:|tel:)/i.test(value)) return value;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return "#";
  return value || "#";
}

/** The `id` attribute: only what an id may safely hold, so a label's `for` can match it. */
const idOf = (field: Node, index: string) => `p-${(text(field["id"]) || text(field["key"]) || index).replace(/[^\w-]/g, "_")}`;

interface Choice {
  value: string;
  label: string;
  disabled?: boolean;
  children?: Choice[];
}

function choicesOf(options: unknown): Choice[] {
  if (!Array.isArray(options)) return [];
  const out: Choice[] = [];
  for (const o of options) {
    if (isNode(o) && Array.isArray(o["options"])) {
      out.push({ value: "", label: text(o["label"]), children: choicesOf(o["options"]) });
    } else if (isNode(o)) {
      out.push({ value: text(o["value"]), label: text(o["label"]) || text(o["value"]) });
    } else if (typeof o === "string" || typeof o === "number") {
      out.push({ value: String(o), label: String(o) });
    }
  }
  return out;
}

const optionTags = (choices: Choice[]): string =>
  choices
    .map((c) =>
      c.children
        ? `<optgroup label="${e(c.label)}">${optionTags(c.children)}</optgroup>`
        : `<option value="${e(c.value)}">${e(c.label)}</option>`,
    )
    .join("");

const flat = (choices: Choice[]): Choice[] => choices.flatMap((c) => (c.children ? flat(c.children) : [c]));

const CONTAINERS = new Set(["fieldset", "details", "form-row", "form-actions", "form-grid", "group", "wrapper"]);
const INPUT_LIKE = new Set(["input", "number", "datepicker", "otp", "phone", "money", "autocomplete", "file", "rating"]);

function inputType(field: Node): string {
  const component = text(field["component"]);
  if (component === "number" || component === "money" || component === "rating") return "number";
  if (component === "datepicker") return "date";
  if (component === "phone") return "tel";
  if (component === "file") return "file";
  const type = text(field["type"]);
  return /^[a-z-]+$/.test(type) && type !== "button" && type !== "submit" ? type : "text";
}

const attrs = (field: Node): string =>
  [field["required"] === true ? " required" : "", field["disabled"] === true ? " disabled" : "", field["readonly"] === true ? " readonly" : ""].join("");

function control(field: Node, id: string): string {
  const component = text(field["component"]);
  const placeholder = text(field["placeholder"]);
  const common = `id="${e(id)}" name="${e(text(field["name"]) || text(field["key"]))}"${attrs(field)}`;
  const describedBy = text(field["hint"]) || text(field["description"]) ? ` aria-describedby="${e(id)}-hint"` : "";

  if (component === "textarea") {
    return `<textarea ${common}${describedBy} placeholder="${e(placeholder)}"></textarea>`;
  }
  if (component === "select") {
    return `<select ${common}${describedBy}>${placeholder ? `<option value="">${e(placeholder)}</option>` : ""}${optionTags(choicesOf(field["options"]))}</select>`;
  }
  if (component === "radio") {
    return flat(choicesOf(field["options"]))
      .map(
        (c, i) =>
          `<label class="choice"><input type="radio" id="${e(id)}-${i}" name="${e(id)}"${attrs(field)} value="${e(c.value)}"> ${e(c.label)}</label>`,
      )
      .join("");
  }
  if (component === "checkbox" || component === "toggle") {
    return `<input type="checkbox" ${common}${describedBy}${component === "toggle" ? ' role="switch"' : ""}>`;
  }
  if (INPUT_LIKE.has(component)) {
    return `<input type="${inputType(field)}" ${common}${describedBy} placeholder="${e(placeholder)}">`;
  }
  return "";
}

function renderField(field: unknown, index: string, depth: number): string {
  if (!isNode(field)) return "";
  const component = text(field["component"]);
  const label = text(field["label"]);
  const hidden = field["hidden"] === true;
  const wrap = (inner: string, extra = "") =>
    `<div class="field ${e(component)}${hidden ? " is-hidden" : ""}${extra}"${hidden ? ' title="hidden at first; a trigger may show it"' : ""}>${inner}</div>`;

  if (component === "title") {
    const level = Math.min(6, Math.max(1, Number(field["level"]) || 2));
    return `<h${level}>${e(label)}</h${level}>`;
  }
  if (component === "caption") return `<p class="caption">${e(label)}</p>`;
  if (component === "divider") return "<hr>";
  if (component === "spacer") return '<div class="spacer"></div>';
  if (component === "link") return wrap(`<a href="${e(safeHref(field["href"]))}" rel="noopener noreferrer">${e(label || text(field["href"]))}</a>`);
  if (component === "button") {
    const type = ["submit", "reset"].includes(text(field["type"])) ? text(field["type"]) : "button";
    return wrap(`<button type="${type}"${attrs(field)}>${e(label)}</button>`);
  }

  if (CONTAINERS.has(component)) {
    const children = Array.isArray(field["fields"]) ? field["fields"] : [];
    const inner = children.map((c, i) => renderField(c, `${index}-${i}`, depth + 1)).join("");
    if (component === "details") return `<details open class="field is-container"><summary>${e(label || "Details")}</summary>${inner}</details>`;
    if (component === "fieldset") return `<fieldset class="field is-container"><legend>${e(label)}</legend>${inner}</fieldset>`;
    const layout = component === "form-row" || component === "form-actions" ? " row" : "";
    return `<div class="field is-container ${e(component)}${layout}">${label && component !== "form-actions" ? `<div class="group-label">${e(label)}</div>` : ""}${inner}</div>`;
  }

  const id = idOf(field, index);
  const html = control(field, id);
  if (!html) {
    // Not drawn here: say so, so the agent does not take the gap for a bug in its form.
    return wrap(`<span class="placeholder">${e(component || "(no component)")}${label ? `: ${e(label)}` : ""} (not drawn in the static preview)</span>`);
  }
  const hint = text(field["hint"]) || text(field["description"]);
  const star = field["required"] === true ? ' <span aria-hidden="true">*</span>' : "";
  const inline = component === "checkbox" || component === "toggle";
  const labelHtml = `<label ${component === "radio" ? "" : `for="${e(id)}"`}>${e(label)}${star}</label>`;
  return wrap(
    `${inline ? `${html}${labelHtml}` : `${labelHtml}${html}`}${hint ? `<small id="${e(id)}-hint">${e(hint)}</small>` : ""}`,
    inline ? " inline" : "",
  );
}

const STYLE = `
body{font:16px/1.4 system-ui,sans-serif;margin:0;padding:1.5rem;background:#f6f7f9;color:#1c1e21}
form{max-width:36rem;margin:0 auto;padding:1.5rem;background:#fff;border:1px solid #d5d8dd;border-radius:8px}
.field{margin:0 0 1rem}.field>label{display:block;font-weight:600;margin-bottom:.25rem}
.field.inline{display:flex;gap:.5rem;align-items:center}.field.inline>label{margin:0;font-weight:400}
.choice{display:block;font-weight:400}
input[type=text],input[type=email],input[type=password],input[type=number],input[type=tel],input[type=url],input[type=date],input[type=search],select,textarea{box-sizing:border-box;width:100%;padding:.5rem;border:1px solid #8a9099;border-radius:4px;font:inherit}
small{display:block;color:#555b63;margin-top:.25rem}
.row{display:flex;gap:1rem;flex-wrap:wrap}.row>.field{flex:1 1 10rem}
.is-hidden{opacity:.5;outline:1px dashed #8a9099}
.placeholder{display:block;padding:.5rem;border:1px dashed #8a9099;border-radius:4px;color:#555b63}
.caption{color:#555b63}.group-label{font-weight:600;margin-bottom:.5rem}
button{padding:.5rem 1rem;font:inherit;border:1px solid #8a9099;border-radius:4px;background:#eef0f3}
button[type=submit]{background:#1f5fbf;color:#fff;border-color:#1f5fbf}
.note{max-width:36rem;margin:1rem auto 0;color:#555b63;font-size:.85rem}
`;

/**
 * A complete HTML page for a normalized form. Pass the result of `normalizeForm`, so every
 * field has its `id`, `name` and `label`.
 */
export function renderPreview(form: unknown): string {
  const fields = Array.isArray(form) ? form : isNode(form) && Array.isArray(form["fields"]) ? form["fields"] : [];
  const title = isNode(form) ? text(form["title"]) : "";
  const body = fields.map((f, i) => renderField(f, String(i), 0)).join("\n");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
<title>${e(title || "Preforms preview")}</title>
<style>${STYLE}</style>
</head>
<body>
<form novalidate>
${title ? `<h1>${e(title)}</h1>\n` : ""}${body}
</form>
<p class="note">Static preview. Triggers do not run and nothing is validated; components marked "not drawn" are drawn by the real renderer.</p>
</body>
</html>
`;
}
