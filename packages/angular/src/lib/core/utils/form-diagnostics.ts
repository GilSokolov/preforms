import { FormIssue, validateForm } from "@preforms/ts";

/**
 * Logs what `validateForm` finds, once per distinct issue (`seen` remembers them).
 * Call it only inside an `ngDevMode` check, from a call site and not a class method, so a
 * production build drops it and `validateForm` with it.
 */
export function reportFormIssues(
  form: { fields: unknown[] },
  components: readonly string[],
  seen: Set<string>,
): void {
  const fresh: FormIssue[] = [];
  for (const issue of validateForm(form, { components })) {
    const signature = `${issue.code}|${issue.path}|${issue.message}`;
    if (seen.has(signature)) continue;
    seen.add(signature);
    fresh.push(issue);
  }
  if (!fresh.length) return;

  const lines = fresh.map((i) => `  ${i.severity} ${i.path} (${i.code}): ${i.message} Fix: ${i.fix}`);
  const count = fresh.length === 1 ? "1 problem" : `${fresh.length} problems`;
  const message = `[preforms] ${count} in this form (turn this off with [validate]="false"):\n${lines.join("\n")}`;

  if (fresh.some((i) => i.severity === "error")) console.error(message);
  else console.warn(message);
}
