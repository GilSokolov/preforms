import { describe, expect, it } from "vitest";
import { DateRange } from "./date-range.field";
import { DateField } from ".";

describe("DateRange", () => {
  it("sets component to 'date-range'", () => {
    const field = new DateRange();
    expect(field.component).toBe("date-range");
  });

  it("creates default start/end DateField children", () => {
    const field = new DateRange();

    expect(field.fields).toHaveLength(2);
    expect(field.fields[0].key).toBe("start");
    expect(field.fields[1].key).toBe("end");
  });

  it("seeds the default fields from a DateRangeValue", () => {
    const start = "2026-01-01";
    const end = "2026-01-10";
    const field = new DateRange({ value: { start, end } });

    expect(field.fields[0].value).toBe(start);
    expect(field.fields[1].value).toBe(end);
  });

  it("attaches a cross-field validation trigger to the end date", () => {
    const field = new DateRange();
    expect(field.fields[1].triggers).toHaveLength(1);
    expect(field.fields[1].triggers?.[0].do).toBe("validate");
  });

  it("allows overriding the default fields with custom DateField instances", () => {
    const customFields: [DateField, DateField] = [
      new DateField({ key: "from" }),
      new DateField({ key: "to" }),
    ];

    const field = new DateRange({ fields: customFields });

    expect(field.fields).toBe(customFields);
  });
});
