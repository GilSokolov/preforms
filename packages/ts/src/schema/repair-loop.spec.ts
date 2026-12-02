import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { normalizeForm, validateForm } from "../index";
import type { Form } from "../json-schema";

// docs/repair-loop.md shows the code of this region. The specs run it and compare the two.
//#region repair-loop
type Message = { role: "user" | "assistant"; content: string };
/** Your model call. It takes the conversation and returns the model's text. */
type Generate = (messages: Message[]) => Promise<string>;

async function buildForm(prompt: string, generate: Generate, attempts = 3): Promise<Form> {
  const messages: Message[] = [{ role: "user", content: prompt }];
  let problems = "";
  for (let i = 0; i < attempts; i++) {
    const answer = await generate(messages);
    try {
      const form = normalizeForm(JSON.parse(answer) as Form);
      if (!Array.isArray(form.fields)) throw new Error("The answer has no `fields` list.");
      const errors = validateForm(form, { json: true }).filter((issue) => issue.severity === "error");
      if (errors.length === 0) return form;
      problems = JSON.stringify(errors);
    } catch (error) {
      problems = String(error);
    }
    messages.push(
      { role: "assistant", content: answer },
      { role: "user", content: `Fix these problems and send the whole form again:\n${problems}` },
    );
  }
  throw new Error(`No valid form after ${attempts} attempts: ${problems}`);
}
//#endregion

const good = JSON.stringify({ fields: [{ component: "input", key: "email" }] });
const broken = JSON.stringify({
  fields: [
    {
      component: "input",
      key: "email",
      triggers: [{ on: "change", do: "toggle", target: "nope", toggle: ["hidden"] }],
    },
  ],
});

/** A model that gives these answers in turn, and records what it was sent. */
const model = (...answers: string[]) => {
  const sent: Message[][] = [];
  const generate: Generate = async (messages) => {
    sent.push([...messages]);
    return answers[Math.min(sent.length, answers.length) - 1]!;
  };
  return { generate, sent };
};

describe("the repair loop of docs/repair-loop.md", () => {
  it("returns a good form at once, normalized", async () => {
    const { generate, sent } = model(good);
    const form = await buildForm("a signup form", generate);
    expect(form.fields[0]).toMatchObject({ id: "email", label: "Email" });
    expect(sent).toHaveLength(1);
  });

  it.each([
    ["a validation error", broken, "unknown-trigger-target"],
    ["text that is not JSON", "Here is your form!", "SyntaxError"],
    ["JSON that is not a form", "{}", "no `fields` list"],
  ])("sends %s back with the answer that caused it", async (_, first, problem) => {
    const { generate, sent } = model(first, good);
    await buildForm("a signup form", generate);
    expect(sent).toHaveLength(2);
    expect(sent[1]![1]).toEqual({ role: "assistant", content: first });
    expect(sent[1]![2]!.content).toContain(problem);
  });

  it("gives up after the last attempt, naming the problem", async () => {
    const { generate, sent } = model(broken);
    await expect(buildForm("a signup form", generate)).rejects.toThrow(/after 3 attempts.*unknown-trigger-target/s);
    expect(sent).toHaveLength(3);
  });

  it("is the code on the page", () => {
    const read = (path: string) => readFileSync(join(process.cwd(), path), "utf-8").replace(/\r\n/g, "\n");
    const region = /\/\/#region repair-loop\n([\s\S]*?)\n\/\/#endregion/.exec(read("src/schema/repair-loop.spec.ts"))![1]!;
    expect(read("../../docs/repair-loop.md")).toContain(`\n${region}\n\`\`\``);
  });
});
