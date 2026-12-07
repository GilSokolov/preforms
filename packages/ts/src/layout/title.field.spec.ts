import { describe, expect, it } from "vitest";
import { Title, TitleLevel } from "./title.field";

describe("Title", () => {
  it("sets component to 'title'", () => {
    const field = new Title("User Information");
    expect(field.component).toBe("title");
  });

  it("defaults the level to H1", () => {
    const field = new Title("User Information");
    expect(field.level).toBe(TitleLevel.H1);
  });

  it("supports the (value, level) shorthand constructor", () => {
    const field = new Title("Address Details", TitleLevel.H2);
    expect(field.value).toBe("Address Details");
    expect(field.level).toBe(TitleLevel.H2);
  });

  it("supports the full config object constructor, including level", () => {
    const field = new Title({
      value: "Address Details",
      level: TitleLevel.H3,
    });

    expect(field.value).toBe("Address Details");
    expect(field.level).toBe(TitleLevel.H3);
  });

  it("defaults the className to the base class only, with no level number in it", () => {
    // The renderer binds className with [class]; a bare "3" would become a class named "3".
    expect(new Title("User Information").className).toBe("preforms-form-title");
    expect(new Title("Address Details", TitleLevel.H2).className).toBe("preforms-form-title");
    expect(new Title({ value: "Address Details", level: TitleLevel.H3 }).className).toBe(
      "preforms-form-title",
    );
  });

  it("keeps a className given in the config", () => {
    const field = new Title({ value: "Address Details", className: "my-title" });
    expect(field.className).toBe("my-title");
  });
});
