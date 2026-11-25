import { describe, expect, it } from "vitest";
import { Rating } from "./rating.field";

describe("Rating", () => {
  it("sets component to 'rating'", () => {
    expect(new Rating({ key: "score" }).component).toBe("rating");
  });

  it("starts with no rating", () => {
    expect(new Rating({ key: "score" }).value).toBeNull();
  });

  it("has five stars unless told otherwise", () => {
    expect(new Rating({ key: "score" }).max).toBe(5);
    expect(new Rating({ key: "score", max: 10 }).max).toBe(10);
  });

  it("keeps an initial rating", () => {
    expect(new Rating({ key: "score", value: 3 }).value).toBe(3);
  });
});
