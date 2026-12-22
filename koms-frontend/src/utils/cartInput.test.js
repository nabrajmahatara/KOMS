import { describe, expect, it } from "vitest";
import { toCartQuantity } from "./cartInput";

describe("toCartQuantity", () => {
  it("keeps whole numbers", () => {
    expect(toCartQuantity("3")).toBe(3);
  });

  it("drops the decimal part the server would reject", () => {
    expect(toCartQuantity("1.5")).toBe(1);
    expect(toCartQuantity("2.9")).toBe(2);
  });

  it("falls back to 1 for empty, zero, negative or non-numbers", () => {
    expect(toCartQuantity("")).toBe(1);
    expect(toCartQuantity("0")).toBe(1);
    expect(toCartQuantity("0.5")).toBe(1);
    expect(toCartQuantity("-4")).toBe(1);
    expect(toCartQuantity("abc")).toBe(1);
  });
});
