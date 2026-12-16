import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// jsdom does not implement this browser API used by Radix sliders.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
// jsdom does not implement matchMedia, used to pick the tooltip side.
window.matchMedia ??= (query: string) =>
  ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }) as unknown as MediaQueryList;
// Vitest's own createObjectURL cannot read jsdom Blobs, so always replace it.
URL.createObjectURL = () => "blob:test-image";

afterEach(() => {
  cleanup();
});
