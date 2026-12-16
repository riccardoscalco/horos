import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TranslationProvider, useTranslation } from "./translationContext";

describe("TranslationProvider", () => {
  it("starts with the translation at the origin", () => {
    const { result } = renderHook(() => useTranslation(), {
      wrapper: TranslationProvider,
    });

    expect(result.current.translation).toEqual({ x: 0, y: 0 });
  });

  it("updates the translation when setTranslation is called", () => {
    const { result } = renderHook(() => useTranslation(), {
      wrapper: TranslationProvider,
    });

    act(() => result.current.setTranslation({ x: 15, y: -5 }));

    expect(result.current.translation).toEqual({ x: 15, y: -5 });
  });
});
