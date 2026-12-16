import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("joins class names into a single string", () => {
    expect(cn("p-2", "text-sm")).toBe("p-2 text-sm");
  });

  it("includes only the classes whose condition is true", () => {
    expect(cn("base", { active: true, disabled: false })).toBe("base active");
  });

  it("keeps the last Tailwind class when two classes conflict", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
  });
});
