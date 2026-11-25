import { describe, expect, it } from "vitest";
import { RatingField } from "./rating.field";

describe("RatingField", () => {
  it("sets component to 'rating'", () => {
    expect(new RatingField({ key: "score" }).component).toBe("rating");
  });

  it("starts with no rating", () => {
    expect(new RatingField({ key: "score" }).value).toBeNull();
  });

  it("has five stars unless told otherwise", () => {
    expect(new RatingField({ key: "score" }).max).toBe(5);
    expect(new RatingField({ key: "score", max: 10 }).max).toBe(10);
  });

  it("keeps an initial rating", () => {
    expect(new RatingField({ key: "score", value: 3 }).value).toBe(3);
  });
});
