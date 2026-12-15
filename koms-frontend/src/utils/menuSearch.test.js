import { describe, expect, it } from "vitest";
import { matchesMenuSearch } from "./menuSearch.js";

const momo = { name: "Chicken Momo", description: "Steamed dumplings with achar" };

describe("matchesMenuSearch", () => {
  it("matches every item when the search is empty or only spaces", () => {
    expect(matchesMenuSearch(momo, "")).toBe(true);
    expect(matchesMenuSearch(momo, "   ")).toBe(true);
  });

  it("matches the name, ignoring case and outer spaces", () => {
    expect(matchesMenuSearch(momo, "  MOMO ")).toBe(true);
  });

  it("matches the description", () => {
    expect(matchesMenuSearch(momo, "dumpling")).toBe(true);
  });

  it("does not match unrelated text or crash without a description", () => {
    expect(matchesMenuSearch(momo, "pizza")).toBe(false);
    expect(matchesMenuSearch({ name: "Monster" }, "steamed")).toBe(false);
  });
});
