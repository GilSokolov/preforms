import { describe, expect, it } from "vitest";
import { Details } from "./details.field";
import { TextField } from "../fields/inputs/text-field";

describe("Details", () => {
  it("sets component to 'details'", () => {
    const field = new Details({
      key: "personalInfo",
      fields: [new TextField("name")],
    });

    expect(field.component).toBe("details");
  });

  it("stores the nested fields", () => {
    const fields = [new TextField("name")];
    const field = new Details({ key: "personalInfo", fields });

    expect(field.fields).toBe(fields);
  });
});
