import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// jsdom does not implement this browser API used by Radix sliders.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
// Vitest's own createObjectURL cannot read jsdom Blobs, so always replace it.
URL.createObjectURL = () => "blob:test-image";

afterEach(() => {
  cleanup();
});
