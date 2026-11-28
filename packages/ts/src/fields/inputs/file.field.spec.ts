import { describe, expect, it } from "vitest";
import { FileField } from "./file.field";

describe("FileField", () => {
  it("sets component to 'file' and forces type to 'file'", () => {
    const field = new FileField({ key: "resume" });
    expect(field.component).toBe("file");
    expect(field.type).toBe("file");
  });

  it("defaults the value to null, or [] when multiple", () => {
    expect(new FileField({ key: "a" }).value).toBeNull();
    expect(new FileField({ key: "a", multiple: true }).value).toEqual([]);
  });

  it("stores accept and multiple options", () => {
    const field = new FileField({
      key: "resume",
      accept: ".pdf,.docx",
      multiple: true,
    });

    expect(field.accept).toBe(".pdf,.docx");
    expect(field.multiple).toBe(true);
  });

  it("stores the size and count limits", () => {
    const field = new FileField({
      key: "resume",
      multiple: true,
      maxSize: 2048,
      minSize: 10,
      maxFiles: 3,
    });

    expect([field.maxSize, field.minSize, field.maxFiles]).toEqual([2048, 10, 3]);
  });
});
