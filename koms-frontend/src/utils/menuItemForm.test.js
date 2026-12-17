import { describe, expect, it } from "vitest";
import { toMenuItemForm, toMenuItemPayload } from "./menuItemForm.js";

describe("toMenuItemPayload", () => {
  it("converts input strings to numbers and trims text", () => {
    expect(toMenuItemPayload({ name: "  Chicken Momo ", price: "250.5", category: "c1", description: " Steamed ", prepTimeMinutes: "15" }))
      .toEqual({ name: "Chicken Momo", price: 250.5, category: "c1", description: "Steamed", prepTimeMinutes: 15 });
  });

  it("treats an empty prep time as 0", () => {
    expect(toMenuItemPayload({ name: "Coke", price: "100", category: "c1", description: "", prepTimeMinutes: "" }).prepTimeMinutes).toBe(0);
  });
});

describe("toMenuItemForm", () => {
  it("fills the edit form from an item with a populated category", () => {
    expect(toMenuItemForm({ name: "Cheese Pizza", price: 600, category: { _id: "c2", name: "Pizza" }, description: "A good Pizza", prepTimeMinutes: 20 }))
      .toEqual({ name: "Cheese Pizza", price: "600", category: "c2", description: "A good Pizza", prepTimeMinutes: "20" });
  });

  it("leaves prep time blank when it is 0 and handles a missing description", () => {
    expect(toMenuItemForm({ name: "Monster", price: 399.97, category: "c1", prepTimeMinutes: 0 }))
      .toEqual({ name: "Monster", price: "399.97", category: "c1", description: "", prepTimeMinutes: "" });
  });

  it("round-trips back to the same payload", () => {
    const item = { name: "Coke", price: 100, category: "c1", description: "Cold", prepTimeMinutes: 1 };
    expect(toMenuItemPayload(toMenuItemForm(item))).toEqual(item);
  });
});
