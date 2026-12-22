import { describe, expect, it } from "vitest";
import { getEmptyMenuMessage, matchesMenuSearch } from "./menuSearch.js";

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

describe("getEmptyMenuMessage", () => {
  it("names the search and the chosen category", () => {
    expect(getEmptyMenuMessage("momo", "Drinks")).toBe('No dishes match "momo" in Drinks. Try another word, or choose All dishes.');
  });

  it("keeps the original wording when All dishes is selected", () => {
    expect(getEmptyMenuMessage(" burger ", "")).toBe('No dishes match "burger". Try another word or clear the search.');
  });

  it("explains an empty category when there is no search", () => {
    expect(getEmptyMenuMessage("", "Desserts")).toBe("There's nothing in Desserts right now. Try another category.");
  });
});
