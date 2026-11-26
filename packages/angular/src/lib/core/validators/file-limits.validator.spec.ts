import { FormControl } from "@angular/forms";
import { describe, expect, it } from "vitest";
import { FormValidationService } from "../services/form-validation.service";
import { FileField } from "@preforms/ts";
import {
  formatBytes,
  maxFilesValidator,
  maxFileSizeValidator,
  minFileSizeValidator,
} from "./file-limits.validator";

const file = (size: number, name = "f.bin") => new File(["x".repeat(size)], name);
const run = (v: ReturnType<typeof maxFileSizeValidator>, value: unknown) =>
  v(new FormControl(value));

describe("file limit validators", () => {
  it("formats byte counts", () => {
    expect(formatBytes(37)).toBe("37 B");
    expect(formatBytes(1024)).toBe("1 KB");
    expect(formatBytes(1536)).toBe("1.5 KB");
    expect(formatBytes(2 * 1024 * 1024)).toBe("2 MB");
  });

  it("maxSize passes at the limit and fails over it, for one file or each of several", () => {
    const v = maxFileSizeValidator(10);
    expect(run(v, file(10))).toBeNull();
    expect(run(v, file(11))?.["maxSize"].message).toBe("must be at most 10 B per file");
    expect(run(v, [file(5), file(11)])).not.toBeNull();
    expect(run(v, [file(5), file(10)])).toBeNull();
  });

  it("minSize passes at the limit and fails under it", () => {
    const v = minFileSizeValidator(10);
    expect(run(v, file(10))).toBeNull();
    expect(run(v, file(9))?.["minSize"].message).toBe("must be at least 10 B per file");
    expect(run(v, [file(10), file(9)])).not.toBeNull();
  });

  it("maxFiles passes at the limit and fails over it", () => {
    const v = maxFilesValidator(2);
    expect(run(v, [file(1), file(1)])).toBeNull();
    expect(run(v, [file(1), file(1), file(1)])?.["maxFiles"].message).toBe(
      "must have at most 2 files",
    );
    expect(run(maxFilesValidator(1), [file(1), file(1)])?.["maxFiles"].message).toBe(
      "must have at most 1 file",
    );
  });

  it("leave an empty control to required", () => {
    for (const empty of [null, [], undefined]) {
      expect(run(maxFileSizeValidator(1), empty)).toBeNull();
      expect(run(minFileSizeValidator(100), empty)).toBeNull();
      expect(run(maxFilesValidator(0), empty)).toBeNull();
    }
  });

  it("are added for a file field from its config", () => {
    const validators = new FormValidationService().getValidators(
      new FileField({ key: "a", multiple: true, maxSize: 5, minSize: 1, maxFiles: 1 }),
    );
    const errors = validators.map((v) => v(new FormControl([file(6), file(6)])));
    const keys = errors.flatMap((e) => Object.keys(e ?? {})).sort();
    expect(keys).toEqual(["maxFiles", "maxSize"]);
  });
});
