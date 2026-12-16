import { describe, expect, it } from "vitest";
import { hexToHsl, hslToHex } from "./color";

describe("hslToHex", () => {
  it("converts pure and gray colors", () => {
    expect(hslToHex([0, 100, 50])).toBe("#ff0000");
    expect(hslToHex([120, 100, 25])).toBe("#008000");
    expect(hslToHex([240, 0, 45])).toBe("#737373");
  });
});

describe("hexToHsl", () => {
  it("converts pure and gray colors", () => {
    expect(hexToHsl("#ff0000")).toEqual([0, 100, 50]);
    expect(hexToHsl("#0000ff")).toEqual([240, 100, 50]);
    expect(hexToHsl("#ff00ff")).toEqual([300, 100, 50]);
    expect(hexToHsl("#ffffff")).toEqual([0, 0, 100]);
  });

  it("returns the hex it was given once converted back", () => {
    for (const hex of ["#3a7bd5", "#c0ffee", "#123456", "#fafafa"]) {
      expect(hslToHex(hexToHsl(hex))).toBe(hex);
    }
  });
});
