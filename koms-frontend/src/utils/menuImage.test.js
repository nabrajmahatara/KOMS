import { beforeAll, describe, expect, it, vi } from "vitest";

let getMenuImage;

beforeAll(async () => {
  // menuImage.js reads these at import time, so set them before importing.
  vi.stubEnv("VITE_API_URL", "http://localhost:4000/api");
  vi.stubGlobal("window", { location: { origin: "http://localhost:5173" } });
  ({ getMenuImage } = await import("./menuImage.js"));
});

describe("getMenuImage", () => {
  it("prefixes uploaded image paths with the API server origin", () => {
    expect(getMenuImage({ imageUrl: "/uploads/menu/pizza.jpg" })).toBe("http://localhost:4000/uploads/menu/pizza.jpg");
  });

  it("returns absolute image URLs unchanged", () => {
    expect(getMenuImage({ imageUrl: "https://cdn.example.com/momo.png" })).toBe("https://cdn.example.com/momo.png");
  });

  it("falls back to the category image when the item has none", () => {
    expect(getMenuImage({}, { imageUrl: "/uploads/menu/drinks.jpg" })).toBe("http://localhost:4000/uploads/menu/drinks.jpg");
  });

  it("uses the placeholder when no image exists", () => {
    expect(getMenuImage({ name: "Coke" })).toBe("/images/menu-placeholder.svg");
    expect(getMenuImage(undefined)).toBe("/images/menu-placeholder.svg");
  });
});
